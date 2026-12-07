import { Check, MapPin } from 'lucide-react'
import { Link, useLoaderData } from 'react-router-dom'
import { CategoryIcon } from '@/components/CategoryIcon'
import { CtaButtons } from '@/components/CtaButtons'
import { Gallery } from '@/components/gallery/Gallery'
import { CtaBand } from '@/components/HomeBlocks'
import { JsonLd } from '@/components/JsonLd'
import { ReviewCard } from '@/components/reviews/ReviewCards'
import { Seo } from '@/components/Seo'
import { useSite, useStrings } from '@/components/site-context'
import { TrustStrip } from '@/components/TrustStrip'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import type { AreaData } from '@/content/view'
import { localizePath } from '@/i18n/lang'
import { absoluteUrl, BUSINESS_ID } from '@/lib/site-url'
import { NotFoundView } from './NotFound'

/**
 * District landing page ("plumber in <district>"): one per service area, linked from the
 * area chips. Local search words in the title, H1 and first paragraph; real distances only.
 */
export function Component() {
  const data = useLoaderData() as AreaData | null
  const site = useSite()
  const t = useStrings()
  if (!data) return <NotFoundView />
  const { area, km, categories, nearby, reviews } = data
  const lang = site.lang
  const n = area.name

  return (
    <>
      <Seo title={t.area.seoTitle(n)} description={t.area.seoDescription(n)} />
      <JsonLd
        data={{
          '@type': 'Service',
          name: t.area.h1(n),
          description: t.area.seoDescription(n),
          url: absoluteUrl(localizePath(`/areas/${area.key}`, lang)),
          provider: { '@id': BUSINESS_ID },
          areaServed: { '@type': 'Place', name: lang === 'ar' ? `حي ${n}، الرياض` : `${n}, Riyadh` },
        }}
      />

      <div className="container-x pt-5 pb-10 lg:pt-8">
        <Breadcrumbs
          items={[
            { label: t.nav.home, to: localizePath('/', lang) },
            { label: t.area.nav },
            { label: n },
          ]}
        />

        <section className="blueprint mt-4 rounded-[26px] p-5 sm:p-9 lg:p-11">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.07] py-1 ps-3 pe-3.5 text-xs font-semibold text-white/90 sm:text-sm">
            <span aria-hidden="true" className="live-dot" />
            {t.trust.emergency}
          </p>
          <h1 className="lh-head mt-4 text-[1.75rem] font-bold text-white sm:text-[2.75rem]">{t.area.h1(n)}</h1>
          <p className="mt-3 max-w-3xl text-base/relaxed text-white/75 sm:text-lg/relaxed">{t.area.lead(n)}</p>
          {km !== null && (
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white/90">
              <MapPin aria-hidden="true" className="size-4 text-orange" />
              {t.area.distance(km)}
            </p>
          )}
          <CtaButtons location="area_hero" className="mt-6" large />
        </section>
        <TrustStrip className="mt-3" />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {categories.map((c) => (
            <section key={c.slug} aria-labelledby={`cat-${c.slug}`} className="card p-5 sm:p-8">
              <h2 id={`cat-${c.slug}`} className="flex items-center gap-2.5 text-lg font-bold">
                <CategoryIcon icon={c.icon} className="size-5 shrink-0 text-orange-text" />
                {t.area.servicesIn(c.name, n)}
              </h2>
              {c.covers.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {c.covers.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wa/10">
                        <Check aria-hidden="true" className="size-3.5 text-wa" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.services.map((s) => (
                  <li key={s.slug}>
                    <Link to={localizePath(`/services/${c.slug}/${s.slug}`, lang)} className="chip hover:border-navy">
                      {s.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={localizePath(`/services/${c.slug}`, lang)} className="chip font-semibold text-orange-text hover:border-navy">
                    {t.area.more}
                  </Link>
                </li>
              </ul>
            </section>
          ))}
        </div>

        {data.gallery.length > 0 && (
          <section aria-labelledby="work-title" className="mt-12">
            <h2 id="work-title" className="lh-head text-2xl font-bold sm:text-4xl">
              {lang === 'ar' ? `من أعمالنا في ${n}` : `Our work in ${n}`}
            </h2>
            <div className="mt-6">
              <Gallery items={data.gallery} categories={data.galleryCategories} showFilter={false} />
            </div>
          </section>
        )}

        {reviews.length > 0 && (
          <section aria-labelledby="reviews-title" className="mt-12">
            <h2 id="reviews-title" className="lh-head text-2xl font-bold sm:text-4xl">
              {t.area.reviews(n)}
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.id}>
                  <ReviewCard review={r} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="faq-title" className="mt-12">
          <h2 id="faq-title" className="lh-head text-2xl font-bold sm:text-4xl">
            {t.common.faqTitle}
          </h2>
          <div className="mt-6">
            <Faq items={t.area.faq(n, km)} />
          </div>
        </section>

        {nearby.length > 0 && (
          <nav aria-labelledby="nearby-title" className="mt-12">
            <h2 id="nearby-title" className="text-lg font-bold">
              {t.area.nearby}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {nearby.map((a) => (
                <li key={a.key}>
                  <Link to={localizePath(`/areas/${a.key}`, lang)} className="chip hover:border-navy">
                    <MapPin aria-hidden="true" className="size-3.5 text-orange-text" />
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      <CtaBand />
    </>
  )
}
