import { Check } from 'lucide-react'
import { Link, useLoaderData } from 'react-router-dom'
import { AreaChips } from '@/components/AreasMap'
import { CategoryIcon, CategoryIllustration, categoryTone } from '@/components/CategoryIcon'
import { CtaButtons } from '@/components/CtaButtons'
import { CtaBand } from '@/components/HomeBlocks'
import { DescribeCard, ServiceCard } from '@/components/ServiceCard'
import { Seo } from '@/components/Seo'
import { GuaranteeCard, StartingPrices } from '@/components/StartingPrices'
import { useSite, useStrings } from '@/components/site-context'
import { TrustStrip } from '@/components/TrustStrip'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Faq } from '@/components/ui/Faq'
import type { CategoryData } from '@/content/view'
import { localizePath } from '@/i18n/lang'
import { NotFoundView } from './NotFound'

/**
 * Category landing page (brief §6.3) — the Google Ads destination for Plumbing and Electrical.
 * No intro animation, no scroll effects; WhatsApp + Call sit in the first screen on mobile.
 */
export function Component() {
  const data = useLoaderData() as CategoryData | null
  const site = useSite()
  const t = useStrings()
  if (!data) return <NotFoundView />
  const { category, services, others } = data
  const lang = site.lang
  const tone = categoryTone(category.icon)

  return (
    <>
      <Seo title={category.headline} description={category.metaDescription} />

      <div className="container-x pt-5 pb-10 lg:pt-8">
        <Breadcrumbs
          items={[
            { label: t.nav.home, to: localizePath('/', lang) },
            { label: t.nav.services, to: localizePath('/services', lang) },
            { label: category.name },
          ]}
        />

        {/* Hero card: H1 + first paragraph carry the service + Riyadh/area words. */}
        <section className="blueprint mt-4 grid grid-cols-1 items-center gap-6 rounded-[26px] p-5 sm:p-9 md:grid-cols-[1fr_220px] lg:grid-cols-[1fr_290px] lg:gap-12 lg:p-11">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.07] py-1 ps-3 pe-3.5 text-xs font-semibold text-white/90 sm:text-sm">
              <span aria-hidden="true" className="live-dot" />
              {t.trust.emergency}
            </p>
            <h1 className="lh-head mt-4 text-[1.75rem] font-bold text-white sm:text-[2.75rem]">{category.headline}</h1>
            <p className="mt-3 max-w-2xl text-base/relaxed text-white/75 sm:text-lg/relaxed">{category.metaDescription}</p>
            <CtaButtons message={{ kind: 'category', message: category.waMessage }} location="category_hero" category={category.slug} className="mt-6" large />
          </div>
          {/* Hidden on phones so WhatsApp + Call stay in the first screen. */}
          <div aria-hidden="true" className="relative hidden aspect-square place-items-center md:grid">
            <span className="absolute inset-[4%] rounded-full bg-white/95 shadow-[inset_0_0_0_10px_rgb(255_255_255/0.35)]" />
            <span className={`absolute inset-[4%] rounded-full ${tone.bg}`} />
            {/* lazy: a hidden (phone) image is then never downloaded; on desktop it loads right after layout. */}
            <CategoryIllustration src={category.imageUrl} icon={category.icon} size={290} className="relative size-full" />
          </div>
        </section>
        <TrustStrip className="mt-3" />

        <section aria-labelledby="areas-title" className="mt-6 card p-5 sm:p-8">
          <h2 id="areas-title" className="text-lg font-bold">
            {t.home.areasTitle}
          </h2>
          <div className="mt-4">
            <AreaChips site={site} />
          </div>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section aria-labelledby="about-title" className="card p-5 sm:p-8">
            <h2 id="about-title" className="text-lg font-bold">
              {t.category.about}
            </h2>
            <p className="mt-3 leading-relaxed text-ink">{category.intro}</p>
          </section>
          <section aria-labelledby="covers-title" className="card p-5 sm:p-8">
            <h2 id="covers-title" className="text-lg font-bold">
              {t.category.covers}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {category.covers.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wa/10">
                    <Check aria-hidden="true" className="size-3.5 text-wa" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <StartingPrices rows={data.prices} id="prices-title" />
          <GuaranteeCard text={data.guarantee} id="guarantee-title" />
        </div>

        <section aria-labelledby="services-title" className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="services-title" className="lh-head text-2xl font-bold sm:text-4xl">
              {t.category.servicesIn(category.name)}
            </h2>
            <p className="text-sm text-muted">{t.common.servicesCount(services.length)}</p>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} category={category} />
              </li>
            ))}
            <li>
              <DescribeCard categoryMessage={category.waMessage} categorySlug={category.slug} />
            </li>
          </ul>
        </section>

        {category.faq.length > 0 && (
          <section aria-labelledby="faq-title" className="mt-12">
            <h2 id="faq-title" className="lh-head text-2xl font-bold sm:text-4xl">
              {t.common.faqTitle}
            </h2>
            <div className="mt-6">
              <Faq items={category.faq} />
            </div>
          </section>
        )}

        {others.length > 0 && (
          <nav aria-labelledby="other-title" className="mt-12">
            <h2 id="other-title" className="text-lg font-bold">
              {t.category.other}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={localizePath(`/services/${o.slug}`, lang)} className="chip hover:border-navy">
                    <CategoryIcon icon={o.icon} className="size-4 text-orange-text" />
                    {o.name}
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
