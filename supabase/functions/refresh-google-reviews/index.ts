// Deno entry point of the refresh-google-reviews Edge Function; the logic (and its rules) is in handler.ts.
import { createClient } from 'npm:@supabase/supabase-js@2.117.2'
import { handle, type Store } from './handler.ts'

// The service role bypasses Row Level Security: this function is the only writer of the cache table.
const db = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
  auth: { persistSession: false, autoRefreshToken: false },
})

const store: Store = {
  async placeIdFromSettings() {
    const { data, error } = await db.from('settings').select('value').eq('key', 'google_place_id').maybeSingle()
    if (error) throw new Error(error.message)
    return typeof data?.value === 'string' && data.value.trim() ? data.value.trim() : null
  },
  async latestFetchedAt() {
    const { data, error } = await db.from('google_reviews_cache').select('fetched_at').order('fetched_at', { ascending: false }).limit(1)
    if (error) throw new Error(error.message)
    return data?.[0]?.fetched_at ?? null
  },
  async insert(payload) {
    const { error } = await db.from('google_reviews_cache').insert({ payload })
    if (error) throw new Error(error.message)
  },
  async prune(keep) {
    const { data, error } = await db.from('google_reviews_cache').select('id').order('fetched_at', { ascending: false }).range(keep, keep + 200)
    if (error) throw new Error(error.message)
    const ids = (data ?? []).map((row) => row.id)
    if (ids.length === 0) return
    const { error: removeError } = await db.from('google_reviews_cache').delete().in('id', ids)
    if (removeError) throw new Error(removeError.message)
  },
}

Deno.serve((req) =>
  handle(req, {
    apiKey: Deno.env.get('GOOGLE_PLACES_API_KEY') ?? '',
    envPlaceId: Deno.env.get('GOOGLE_PLACE_ID') ?? '',
    store,
    fetch: (url, init) => fetch(url, init),
    log: (message) => console.log(message),
  }),
)
