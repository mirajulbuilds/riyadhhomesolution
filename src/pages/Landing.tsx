import { Check, MapPin, ShieldCheck, Tag } from 'lucide-react'
import { useLoaderData } from 'react-router-dom'
import { CtaButtons } from '@/components/CtaButtons'
import { CtaBand, HowWeWork } from '@/components/HomeBlocks'
import { Carousel, GoogleReviewCard, GoogleSummary, ReviewCard } from '@/components/reviews/ReviewCards'
import { Seo } from '@/components/Seo'
import { useSite, useStrings } from '@/components/site-context'
import { TrustRow } from '@/components/TrustRow'
import type { LandingData } from '@/content/view'
import type { WhatsAppMessage } from '@/lib/contact'
import { NotFoundView } from './NotFound'

const L = {
  ar: {
    includes: 'ماذا يشمل العمل',
    prices: 'أسعار تبدأ من',
    from: (n: number) => `يبدأ من ${n} ريال`,
    priceNote: 'السعر النهائي نؤكده لك عبر واتساب قبل أن يبدأ الفني.', // review-ar
    areas: 'الأحياء التي نخدمها',
    guarantee: 'الضمان',
    reviews: 'آراء عملائنا',
    how: 'كيف نعمل',
    draft: 'مسودة: هذه الصفحة تحتاج تأكيد صاحب العمل قبل نشرها.',
  },
  en: {
    includes: 'What the job includes',
    prices: 'Starting prices',
    from: (n: number) => `From SAR ${n}`,
    priceNote: 'We confirm the final price on WhatsApp before the technician starts.',
    areas: 'Areas we cover',
    guarantee: 'Our guarantee',
    reviews: 'What our customers say',
    how: 'How we work',
    draft: 'Draft: this page needs the owner’s confirmation before it goes live.',
  },
} as const

/**
 * Google Ads landing page, one per job (/lp/<job>, /en/lp/<job>). Call and WhatsApp sit right
 * under the headline; then what's included, starting prices, areas, guarantee and reviews.
 * noindex and left out of the sitemap: the same jobs already have indexed service pages.
 */
export function Component() {
  const data = useLoaderData() as LandingData | null
  const site = useSite()
  const t = useStrings()
  if (!data) return <NotFoundView />
  const s = L[site.lang]
  const message: WhatsAppMessage = { kind: 'category', message: data.waMessage }
  const cta = { message, category: data.category, service: `lp:${data.slug}` }
  const reviewCards = [
    ...(data.google?.reviews ?? []).filter((r) => r.text).map((r, i) => <GoogleReviewCard key={`g${i}`} review={r} />),
    ...data.reviews.map((r) => <ReviewCard key={r.id} review={r} />),
  ]

  return (
    <>
      <Seo title={data.title} description={data.intro} noindex />

      <section className="-mt-(--header-h) bg-navy blueprint pt-(--header-h)">
        <div className="container-x py-10 lg:py-16">
          {data.needsConfirmation && (
            <p role="note" className="mb-5 rounded-xl border-2 border-dashed border-orange bg-orange/10 px-4 py-3 text-sm font-bold text-white">
              {s.draft}
            </p>
          )}
          <h1 className="lh-head max-w-[22ch] text-[2rem] font-bold text-white sm:text-5xl">{data.title}</h1>
          <p className="mt-4 max-w-2xl text-lg/relaxed text-white/75">{data.intro}</p>
          <CtaButtons {...cta} location="lp_hero" className="mt-7" large />
          <div className="mt-8 border-t border-white/10 pt-6">
            <TrustRow />
          </div>
        </div>
      </section>

      <div className="container-x grid grid-cols-1 gap-6 py-10 lg:grid-cols-2 lg:py-14">
        <section aria-labelledby="lp-includes" className="card p-5 sm:p-8">
          <h2 id="lp-includes" className="text-xl font-bold">
            {s.includes}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {data.includes.map((i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wa/10">
                  <Check aria-hidden="true" className="size-3.5 text-wa" />
                </span>
                {i}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="lp-prices" className="card p-5 sm:p-8">
          <h2 id="lp-prices" className="flex items-center gap-2 text-xl font-bold">
            <Tag aria-hidden="true" className="size-5 text-orange-text" />
            {s.prices}
          </h2>
          <ul className="mt-4 divide-y divide-line">
            {data.prices.map((p) => (
              <li key={p.key} className="flex items-center justify-between gap-4 py-3">
                <span>{p.label}</span>
                {p.price != null ? (
                  <span className="shrink-0 font-bold text-navy">{s.from(p.price)}</span>
                ) : (
                  <span className="min-w-0 text-end text-sm font-bold break-words text-orange-text">[{p.placeholder}]</span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{s.priceNote}</p>
        </section>

        <section aria-labelledby="lp-guarantee" className="card p-5 sm:p-8">
          <h2 id="lp-guarantee" className="flex items-center gap-2 text-xl font-bold">
            <ShieldCheck aria-hidden="true" className="size-5 text-wa" />
            {s.guarantee}
          </h2>
          <p className="mt-3 text-base/relaxed">{data.guarantee ?? '[GUARANTEE: what do we really guarantee?]'}</p>
        </section>

        <section aria-labelledby="lp-areas" className="card p-5 sm:p-8">
          <h2 id="lp-areas" className="flex items-center gap-2 text-xl font-bold">
            <MapPin aria-hidden="true" className="size-5 text-orange-text" />
            {s.areas}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {site.areas.map((a) => (
              <li key={a.key} className="chip">
                {a.name}
              </li>
            ))}
          </ul>
          {site.areasNote && <p className="mt-3 text-sm text-muted">{site.areasNote}</p>}
        </section>
      </div>

      <section aria-labelledby="lp-reviews" className="container-x pb-10 lg:pb-14">
        <h2 id="lp-reviews" className="mb-5 text-2xl font-bold">
          {s.reviews}
        </h2>
        <GoogleSummary google={data.google} />
        {reviewCards.length > 0 && (
          <div className="mt-5">
            <Carousel label={s.reviews}>{reviewCards}</Carousel>
          </div>
        )}
        <CtaButtons {...cta} location="lp_reviews" className="mt-6" />
      </section>

      <section aria-labelledby="lp-how" className="container-x pb-12 lg:pb-16">
        <h2 id="lp-how" className="mb-6 text-2xl font-bold">
          {t.steps.title}
        </h2>
        <HowWeWork compact />
      </section>

      <CtaBand />
    </>
  )
}
