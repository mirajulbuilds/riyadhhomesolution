/**
 * Short job videos shown on the Our Work page. Files live in public/videos/ (MP4 H.264/AAC + a .webp poster).
 * Newest first. Added by hand: the admin gallery only handles photos.
 */
export interface WorkVideo {
  id: string
  src: string
  poster: string
  width: number
  height: number
  caption_ar: string
  caption_en: string
  /** yyyy-mm-dd */
  takenOn: string
}

export const WORK_VIDEOS: readonly WorkVideo[] = [
  {
    id: 'main-breaker-rain-pipe-floor-drain',
    src: '/videos/main-breaker-rain-pipe-floor-drain.mp4',
    poster: '/videos/main-breaker-rain-pipe-floor-drain.webp',
    width: 478,
    height: 850,
    caption_ar: 'تركيب القاطع الرئيسي للكهرباء، وماسورة تصريف مياه الأمطار، ومصرف أرضي عند البوابة لتصريف كل مياه الأرضية', // review-ar
    caption_en: 'Main breaker, a rain-water drain pipe, and a floor drain at the gate that carries away all the floor water',
    takenOn: '2026-12-05',
  },
]
