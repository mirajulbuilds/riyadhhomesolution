// Kept apart from reviews.ts so the form can shrink photos without loading the Supabase client.
import { compressImage } from './image'

/** The database and the storage rules refuse more (migration 20261208090000). */
export const MAX_REVIEW_PHOTOS = 5

/**
 * Shrinks one chosen photo in the browser (longest side 1200 px, WebP or JPEG), so a phone photo
 * of several MB goes out as about 0.2–0.4 MB. Called as soon as the visitor picks the photo, so an
 * unreadable file is reported at once. The storage bucket refuses anything over 1 MB.
 */
export async function preparePhoto(file: File): Promise<Blob> {
  let blob = await compressImage(file, { maxSize: 1200, quality: 0.8 })
  if (blob.size > 900_000) blob = await compressImage(file, { maxSize: 1000, quality: 0.65 })
  return blob
}
