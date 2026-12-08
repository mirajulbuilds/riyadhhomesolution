import { WORK_VIDEOS } from '@/content/work-videos'
import { useSite, useStrings } from '../site-context'

/** Job videos (portrait phone clips) on the Our Work page. Nothing downloads until the visitor presses play. */
export function WorkVideos() {
  const { lang } = useSite()
  const t = useStrings()
  if (WORK_VIDEOS.length === 0) return null
  return (
    <section aria-labelledby="work-videos" className="mb-12">
      <h2 id="work-videos" className="lh-head text-2xl font-bold text-navy sm:text-3xl">
        {t.work.videosTitle}
      </h2>
      <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WORK_VIDEOS.map((v) => {
          const caption = lang === 'ar' ? v.caption_ar : v.caption_en
          return (
            <li key={v.id} className="card mx-auto w-full max-w-sm overflow-hidden p-0 sm:mx-0">
              <video
                controls
                playsInline
                preload="none"
                poster={v.poster}
                width={v.width}
                height={v.height}
                aria-label={caption}
                style={{ aspectRatio: `${v.width} / ${v.height}` }}
                className="block h-auto w-full bg-navy-deep object-contain"
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <p className="p-4 text-sm font-semibold text-navy">{caption}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
