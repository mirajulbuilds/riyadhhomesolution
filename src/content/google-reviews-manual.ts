import type { GoogleReviewsPayload } from './types'

/**
 * The shop's Google Maps rating and written reviews, copied by hand from the listing on
 * 2026-12-05 (owner's request). Shown only while there is no fresh copy from the
 * refresh-google-reviews function (needs GOOGLE_PLACES_API_KEY, not set).
 * Update `rating`, `userRatingCount` and `reviews` when new reviews arrive on Google.
 * All reviews listed on Google, written ones first; star-only ones have no text.
 */
export const MANUAL_GOOGLE_REVIEWS: { payload: GoogleReviewsPayload; fetched_at: string } = {
  fetched_at: '2026-12-05T12:00:00+03:00',
  payload: {
    rating: 5,
    userRatingCount: 10,
    reviews: [
      { authorName: 'Awais Khan', rating: 5, text: 'Very good service and excellent work' },
      { authorName: 'Mamun Hawladar', rating: 5, text: 'Good service. I recommend.' },
      { authorName: 'Azeem Riaz', rating: 5, text: 'Nice 👍 🙂' },
      { authorName: 'AFZAAL GUJJAR', rating: 5 },
      { authorName: 'Kamel El Masry', rating: 5 },
      { authorName: 'فني تكييف صيانه', rating: 5 },
      { authorName: 'Md Alamin Hossain', rating: 5 },
      { authorName: 'Akashi', rating: 5 },
      { authorName: 'SECURE VISION 360', rating: 5 },
      { authorName: 'نور الشاذلى الشاوذليه', rating: 5 },
      { authorName: 'Mirajul Islam', rating: 5 },
    ],
  },
}
