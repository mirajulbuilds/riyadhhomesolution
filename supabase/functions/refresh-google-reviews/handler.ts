/*
 * refresh-google-reviews: copies the shop's Google rating and latest reviews into the
 * google_reviews_cache table, where the site build reads them (src/content/server.ts).
 *
 * Called once a day by the database scheduler (pg_cron, see the migration) and once a week by the
 * keep-alive GitHub Action. It needs no login and takes no input, so anyone may call it; that is
 * safe because it can only ever do this one thing, and it throttles itself:
 *   - a copy younger than MIN_AGE_HOURS is kept as it is (no call to Google),
 *   - one attempt at most every ATTEMPT_GAP_MINUTES per running instance, even after errors.
 *
 * Place ID: settings.google_place_id (editable in the admin panel) wins over the GOOGLE_PLACE_ID
 * secret. API key: the GOOGLE_PLACES_API_KEY secret; it is never logged or sent back.
 * Until both exist the function answers "not_configured" (HTTP 200: the database was reached,
 * which is all the keep-alive needs).
 *
 * Pure module (no Deno APIs) so it can be run in Node with mocks; index.ts is the Deno entry point.
 */

export const MIN_AGE_HOURS = 20
export const ATTEMPT_GAP_MINUTES = 10
/** Older copies are deleted; the build only ever reads the newest. */
export const KEEP_ROWS = 5
const FIELD_MASK = 'rating,userRatingCount,reviews'

export interface CachePayload {
  rating?: number
  userRatingCount?: number
  reviews: Array<{
    authorName: string
    authorPhotoUri?: string
    authorUri?: string
    rating: number
    text?: string
    relativePublishTimeDescription?: string
    publishTime?: string
  }>
}

export interface Store {
  /** settings.google_place_id, or null when empty. */
  placeIdFromSettings: () => Promise<string | null>
  /** fetched_at of the newest cached copy, or null. */
  latestFetchedAt: () => Promise<string | null>
  insert: (payload: CachePayload) => Promise<void>
  prune: (keep: number) => Promise<void>
}

export interface Deps {
  apiKey: string
  /** GOOGLE_PLACE_ID secret; used only when the admin setting is empty. */
  envPlaceId: string
  store: Store
  fetch: (url: string, init: { headers: Record<string, string>; signal?: AbortSignal }) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>
  now?: () => number
  log?: (message: string) => void
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

/** Google Place IDs: "ChIJ…" style, letters, digits, "-" and "_". */
export const isPlaceId = (value: string) => /^[A-Za-z0-9_-]{10,255}$/.test(value)

const str = (v: unknown, max: number): string | undefined => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : undefined)
const httpsUrl = (v: unknown): string | undefined => {
  const s = str(v, 2000)
  if (!s) return undefined
  try {
    // Google sends photo links without a scheme ("//lh3.googleusercontent.com/…") at times.
    const url = new URL(s.startsWith('//') ? `https:${s}` : s)
    return url.protocol === 'https:' ? url.toString() : undefined
  } catch {
    return undefined
  }
}

/** Places API (New) "Place" → the small shape the site stores. Anything unexpected is dropped. */
export function toPayload(place: unknown): CachePayload | null {
  if (!place || typeof place !== 'object') return null
  const p = place as Record<string, unknown>
  const rating = typeof p.rating === 'number' && p.rating >= 1 && p.rating <= 5 ? p.rating : undefined
  const count = typeof p.userRatingCount === 'number' && p.userRatingCount >= 0 ? Math.floor(p.userRatingCount) : undefined
  const reviews: CachePayload['reviews'] = []
  for (const raw of Array.isArray(p.reviews) ? p.reviews.slice(0, 10) : []) {
    if (!raw || typeof raw !== 'object') continue
    const r = raw as Record<string, unknown>
    const author = (r.authorAttribution ?? {}) as Record<string, unknown>
    const authorName = str(author.displayName, 120)
    const stars = typeof r.rating === 'number' ? Math.round(r.rating) : NaN
    if (!authorName || !(stars >= 1 && stars <= 5)) continue
    // The review as its author wrote it, not Google's translation.
    const original = (r.originalText ?? r.text ?? {}) as Record<string, unknown>
    reviews.push({
      authorName,
      authorPhotoUri: httpsUrl(author.photoUri),
      authorUri: httpsUrl(author.uri),
      rating: stars,
      text: str(original.text, 4000),
      relativePublishTimeDescription: str(r.relativePublishTimeDescription, 80),
      publishTime: str(r.publishTime, 40),
    })
  }
  if (rating === undefined && count === undefined && reviews.length === 0) return null
  return { rating, userRatingCount: count, reviews }
}

/** One per running instance: when Google was last asked (also after a failed attempt). */
let lastAttemptAt = 0
export const resetAttemptGuard = () => {
  lastAttemptAt = 0
}

export async function handle(req: Request, deps: Deps): Promise<Response> {
  const log = deps.log ?? (() => {})
  const now = (deps.now ?? Date.now)()
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (req.method !== 'POST' && req.method !== 'GET') return json(405, { status: 'method' })

  let latest: string | null
  let settingPlaceId: string | null
  try {
    ;[latest, settingPlaceId] = await Promise.all([deps.store.latestFetchedAt(), deps.store.placeIdFromSettings()])
  } catch (err) {
    log(`database read failed: ${err instanceof Error ? err.message : 'unknown error'}`)
    return json(500, { status: 'database_error' })
  }

  const placeId = (settingPlaceId ?? '').trim() || deps.envPlaceId.trim()
  if (!deps.apiKey.trim() || !isPlaceId(placeId)) return json(200, { status: 'not_configured', cached_at: latest })

  const ageHours = latest ? (now - new Date(latest).getTime()) / 3_600_000 : Infinity
  if (ageHours >= 0 && ageHours < MIN_AGE_HOURS) return json(200, { status: 'fresh', cached_at: latest })
  if (now - lastAttemptAt < ATTEMPT_GAP_MINUTES * 60_000) return json(200, { status: 'throttled', cached_at: latest })
  lastAttemptAt = now

  let place: unknown
  try {
    const res = await deps.fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=ar`, {
      headers: { 'X-Goog-Api-Key': deps.apiKey.trim(), 'X-Goog-FieldMask': FIELD_MASK },
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      log(`Google Places answered ${res.status}`)
      return json(502, { status: 'google_error', google_status: res.status, cached_at: latest })
    }
    place = await res.json()
  } catch (err) {
    log(`Google Places request failed: ${err instanceof Error ? err.name : 'unknown error'}`)
    return json(502, { status: 'google_unreachable', cached_at: latest })
  }

  const payload = toPayload(place)
  if (!payload) {
    log('Google Places sent no rating and no reviews')
    return json(502, { status: 'google_empty', cached_at: latest })
  }

  try {
    await deps.store.insert(payload)
    await deps.store.prune(KEEP_ROWS)
  } catch (err) {
    log(`database write failed: ${err instanceof Error ? err.message : 'unknown error'}`)
    return json(500, { status: 'database_error' })
  }
  log(`cached: rating ${payload.rating ?? '-'}, ${payload.userRatingCount ?? '-'} ratings, ${payload.reviews.length} reviews`)
  return json(200, { status: 'refreshed', rating: payload.rating ?? null, count: payload.userRatingCount ?? null, reviews: payload.reviews.length })
}
