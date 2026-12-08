import { MAX_REVIEW_PHOTOS } from './review-photos'
import { getSupabase, isSupabaseConfigured } from './supabase'

export interface ReviewInput {
  name: string
  /** E.164, from normalizePhone(). Stored for verification only; never readable by visitors. */
  phone: string
  district: string | null
  service: string | null
  rating: number
  body: string
  /** Already shrunk with preparePhoto() (review-photos.ts), at most MAX_REVIEW_PHOTOS. */
  photos: Blob[]
}

export type ReviewSubmitError = 'unavailable' | 'failed' | 'rate_limited'

export class ReviewError extends Error {
  constructor(public reason: ReviewSubmitError) {
    super(reason)
  }
}

/**
 * Sends a website review: a row in public.reviews listing its photo paths, then each photo →
 * private "reviews" bucket (pending/…). The database forces status=pending and source=website;
 * nothing is published before the owner approves it. Limits (database): 10 reviews per connection
 * per hour; uploads only for paths a review just listed, 5 at most, 1 MB each.
 *
 * The row goes first: the storage rules accept a photo only after its review exists. If a photo
 * upload fails, the review itself is still saved.
 */
export async function submitReview(input: ReviewInput): Promise<void> {
  if (!isSupabaseConfigured()) throw new ReviewError('unavailable')
  const db = await getSupabase()

  const photos = input.photos.slice(0, MAX_REVIEW_PHOTOS).map((blob) => ({
    blob,
    path: `pending/${crypto.randomUUID()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`,
  }))

  const { error } = await db.from('reviews').insert({
    name: input.name,
    phone: input.phone,
    district: input.district,
    service_text: input.service,
    rating: input.rating,
    body: input.body,
    // Private bucket: object paths only. The admin copies approved photos into "site".
    photo_paths: photos.map((p) => p.path),
  })
  if (error) throw new ReviewError(error.hint === 'rate_limited' ? 'rate_limited' : 'failed')

  await Promise.all(
    photos.map((p) => db.storage.from('reviews').upload(p.path, p.blob, { contentType: p.blob.type, upsert: false })),
  )
}
