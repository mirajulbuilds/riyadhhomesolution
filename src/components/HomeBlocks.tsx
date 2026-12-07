import { CalendarCheck, Clock, MapPin, MessageCircle, PackageCheck, Phone, Siren, Truck, Users, Wrench, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { mapEmbedSrc } from '@/lib/contact'
import { formatHours } from '@/lib/hours'
import { CallLink, WhatsAppLink } from './ContactLinks'
import { BrandIcon } from './icons/BrandIcon'
import { rhsMarkReversed } from './icons/rhs-mark'
import { useContextualCta, useSite, useStrings } from './site-context'

const WHY_ICONS: LucideIcon[] = [Users, PackageCheck, CalendarCheck, Siren]

const plus = (n: number, lang: 'ar' | 'en') => (lang === 'ar' ? `+${n}` : `${n}+`)

/**
 * "Why us" (home): the heading and the shop's numbers stay in view on one side while the four
 * differentiators from brief §1 scroll past on the other — rows and hairlines, no cards.
 */
export function WhyUs() {
  const site = useSite()
  const t = useStrings()
  const stats = [
    { value: String(site.sinceYear), label: t.about.stats.since },
    { value: plus(site.yearsInBuilding, site.lang), label: t.about.stats.years },
    { value: plus(site.technicians, site.lang), label: t.about.stats.technicians },
    { value: plus(site.areasCount, site.lang), label: t.about.stats.areas },
  ]
  return (
    <section aria-labelledby="home-why" className="container-x grid grid-cols-1 gap-10 py-14 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-24">
      <div data-reveal="up" className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">{t.eyebrows.why}</p>
        <h2 id="home-why" className="lh-head mt-3 text-[1.75rem] font-bold sm:text-4xl lg:text-[2.625rem]">
          {t.home.whyTitle}
        </h2>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-muted">{s.label}</dt>
              {/* Counts up when it scrolls into view; the final value is always in the HTML. */}
              <dd className="text-4xl font-extrabold text-navy tabular-nums sm:text-5xl">
                <span dir="ltr" className="inline-block" data-count>
                  {s.value}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ol data-reveal="stagger" className="divide-y divide-line border-y border-line">
        {t.why.map((item, i) => {
          const Icon = WHY_ICONS[i] ?? Wrench
          // The "since" title follows the founding year in settings.
          const title = i === 2 ? t.trust.since(site.sinceYear) : item.title
          return (
            <li key={item.title} className="group grid grid-cols-[auto_1fr] items-start gap-x-5 py-7 sm:gap-x-8 sm:py-9">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy transition-[scale] duration-500 group-hover:scale-105">
                <Icon aria-hidden="true" className="size-6 text-orange" />
              </span>
              <div>
                <p aria-hidden="true" className="text-xs font-bold text-orange-text tabular-nums">
                  0{i + 1}
                </p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">{title}</h3>
                <p className="mt-2 max-w-[52ch] leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

const STEP_ICONS: LucideIcon[] = [MessageCircle, CalendarCheck, Truck, Wrench]

/**
 * The 4-step process. When it scrolls into view the line draws across the steps, a small van
 * drives along it in the reading direction and each step lights up as it is reached
 * (brief §8.3; styles/motion.css). On phones the line runs down the side instead, no van.
 * `compact` (service pages): two columns, steps light up, no line.
 */
export function HowWeWork({ compact = false }: { compact?: boolean }) {
  const t = useStrings()
  return (
    <ol
      data-reveal="steps"
      className={`steps relative grid grid-cols-1 gap-x-6 gap-y-8 ${compact ? 'sm:grid-cols-2' : 'steps-wide lg:grid-cols-4 lg:gap-x-8'}`}
    >
      {!compact && (
        <li aria-hidden="true" className="steps-line inset-y-7 start-[27px] w-0.5 lg:inset-x-[12.5%] lg:inset-y-auto lg:top-[27px] lg:h-0.5 lg:w-auto">
          <span className="steps-line-track" />
          <span className="steps-line-fill" />
          <span className="steps-runner">
            <span className="steps-van">
              <Truck className="size-[18px] rtl:-scale-x-100" />
            </span>
          </span>
        </li>
      )}
      {t.steps.items.map((step, i) => {
        const Icon = STEP_ICONS[i] ?? Wrench
        return (
          <li
            key={step.title}
            style={{ '--i': i } as CSSProperties}
            className={`relative flex gap-4 ${compact ? '' : 'lg:flex-col lg:items-center lg:text-center'}`}
          >
            <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line">
              <Icon aria-hidden="true" className="size-6 text-navy/50" />
              <span className="step-lit">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <span className="absolute -end-1 -top-1 grid size-6 place-items-center rounded-full bg-orange text-xs font-bold text-navy ring-2 ring-bg">{i + 1}</span>
            </span>
            <div className="step-text">
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="mt-1.5 text-sm/relaxed text-muted lg:mx-auto lg:max-w-[26ch]">{step.body}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/* The house from the logo (roof + walls), as a watermark on the call-to-action band. */
const HOUSE_VIEW_BOX = '100 -95 202 305'

/** Final orange call-to-action band (navy text on orange for contrast). */
export function CtaBand() {
  const site = useSite()
  const t = useStrings()
  const cta = useContextualCta()
  return (
    <section aria-labelledby="cta-band" className="container-x py-14 lg:py-20">
      <div
        data-reveal="up"
        className="relative isolate overflow-hidden rounded-[28px] bg-orange px-6 py-10 sm:px-12 sm:py-14 lg:grid lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12 lg:px-16 lg:py-16"
      >
        <svg aria-hidden="true" viewBox={HOUSE_VIEW_BOX} className="absolute -end-6 -bottom-14 -z-10 h-[125%] w-auto opacity-[0.11] sm:end-10">
          <path d={rhsMarkReversed.house.d} fill="var(--navy)" fillRule="evenodd" />
          <path d={rhsMarkReversed.wrench.d} fill="var(--navy)" fillRule="evenodd" />
        </svg>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-navy">
            <span aria-hidden="true" className="size-2 rounded-full bg-navy" />
            {t.eyebrows.cta}
          </p>
          <h2 id="cta-band" className="lh-head mt-3 text-[1.9rem] font-bold text-navy sm:text-5xl ltr:font-extrabold">
            {t.home.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-lg/relaxed text-navy/80">{t.home.ctaBody}</p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap lg:mt-0 lg:shrink-0">
          <WhatsAppLink message={cta.message} category={cta.category} service={cta.service} location="cta_band" className="btn btn-wa btn-lg">
            <BrandIcon name="whatsapp" size={20} />
            {t.cta.whatsappUs}
          </WhatsAppLink>
          <CallLink location="cta_band" category={cta.category} service={cta.service} className="btn btn-navy btn-lg">
            <Phone aria-hidden="true" className="size-5" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </CallLink>
        </div>
      </div>
    </section>
  )
}

/** Opening hours rows + emergency line. */
export function HoursList({ className = '' }: { className?: string }) {
  const site = useSite()
  return (
    <div className={className}>
      <ul className="space-y-1.5">
        {formatHours(site.hours, site.lang).map((row) => (
          <li key={row.days} className="flex items-start gap-2">
            <Clock aria-hidden="true" className="mt-1 size-4 shrink-0 text-orange-text" />
            <span>
              <span className="font-semibold text-navy">{row.days}:</span> <span>{row.time}</span>
            </span>
          </li>
        ))}
        {site.hoursNote && <li className="text-sm text-muted">{site.hoursNote}</li>}
        <li className="flex items-center gap-2 font-semibold text-navy">
          <Siren aria-hidden="true" className="size-4 shrink-0 text-orange-text" />
          {site.emergency}
        </li>
      </ul>
    </div>
  )
}

/**
 * Google Map of the shop. The iframe (~0.5 MB of Google scripts) is only created when it comes
 * within 200px of the screen or the visitor taps "Show map"; the box is sized up front, so
 * nothing shifts. Without JavaScript the map is embedded directly (noscript).
 */
export function MapEmbed({ className = '' }: { className?: string }) {
  const site = useSite()
  const t = useStrings()
  const box = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  // Pin on the shop's own Google listing marker (settings shop_lat / shop_lng).
  const src = mapEmbedSrc(site.geo, site.lang)
  const frameClass = 'block aspect-[4/3] h-auto w-full border-0 sm:aspect-[16/10]'

  useEffect(() => {
    const el = box.current
    if (!el || show || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [show])

  return (
    <div ref={box} className={`overflow-hidden rounded-card border border-line bg-bg ${className}`}>
      {show ? (
        <iframe title={t.about.mapTitle} src={src} referrerPolicy="no-referrer-when-downgrade" className={frameClass} allowFullScreen />
      ) : (
        <button
          type="button"
          onClick={() => setShow(true)}
          className={`${frameClass} grid cursor-pointer place-items-center bg-[radial-gradient(circle_at_50%_45%,#fff,var(--bg)_70%)]`}
        >
          <span className="flex flex-col items-center gap-2 text-navy">
            <span className="grid size-14 place-items-center rounded-full bg-orange text-navy shadow">
              <MapPin aria-hidden="true" className="size-7" />
            </span>
            <span className="font-semibold">{t.about.showMap}</span>
            <span className="max-w-xs px-4 text-center text-sm text-muted">{site.addressLine}</span>
          </span>
        </button>
      )}
      <noscript>
        <iframe title={t.about.mapTitle} src={src} loading="lazy" className={frameClass} />
      </noscript>
    </div>
  )
}
