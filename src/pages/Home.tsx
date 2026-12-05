import { ArrowLeft, ChevronLeft, MapPin } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link, useLoaderData } from 'react-router-dom'
import { AreasBlock } from '@/components/AreasMap'
import { CategoryIcon, CategoryIllustration, categoryFx, categoryGlow, categoryTone } from '@/components/CategoryIcon'
import { WhatsAppLink } from '@/components/ContactLinks'
import { CtaButtons } from '@/components/CtaButtons'
import { ExpatCard } from '@/components/ExpatCard'
import { Gallery } from '@/components/gallery/Gallery'
import { HeroStory } from '@/components/home/HeroStory'
import { LogoIntro } from '@/components/home/LogoIntro'
import { CtaBand, HowWeWork, WhyUs } from '@/components/HomeBlocks'
import { BrandIcon } from '@/components/icons/BrandIcon'
import { Carousel, GoogleReviewCard, GoogleSummary, ReviewCard } from '@/components/reviews/ReviewCards'
import { Seo } from '@/components/Seo'
import { useSite, useStrings } from '@/components/site-context'
import { TrustRow } from '@/components/TrustRow'
import { Faq } from '@/components/ui/Faq'
import { SectionHead } from '@/components/ui/Section'
import type { HomeData } from '@/content/view'
import { localizePath } from '@/i18n/lang'

type Category = HomeData['categories'][number]

export function Component() {
  const data = useLoaderData() as HomeData
  const site = useSite()
  const t = useStrings()
  const lang = site.lang
  const primary = data.categories.filter((c) => c.isPrimary)
  const secondary = data.categories.filter((c) => !c.isPrimary)
  const reviewCards = [
    ...(data.google?.reviews ?? []).map((r, i) => <GoogleReviewCard key={`g${i}`} review={r} />),
    ...data.reviews.map((r) => <ReviewCard key={r.id} review={r} />),
  ]
  // "Promise — proof": the second half of the approved headline carries the accent colour.
  const [headline, accent] = t.hero.title.split(' — ')
  const railItems = [
    ...data.categories.map((c) => ({ key: c.slug, icon: c.icon, label: c.name })),
    { key: 'since', icon: null, label: t.trust.since(site.sinceYear) },
    { key: 'parts', icon: null, label: t.trust.parts },
    { key: 'team', icon: null, label: t.common.ownTechnicians },
    { key: 'price', icon: null, label: t.cta.priceOnWhatsapp },
  ]

  return (
    <>
      <Seo fullTitle={t.pages.homeTitle} description={t.pages.homeDescription} />
      <LogoIntro />

      {/* Hero: copy first (the H1 is the LCP), the story scene beside / below it. On desktop the
          section stays in place while scroll plays the story (HeroStory sets data-pin). */}
      <section className="hero-pin -mt-(--header-h) bg-navy">
        {/* The blueprint surface clips its own overflow, so it sits on the sticky box, not around it. */}
        <div className="hero-sticky blueprint flex items-center pt-(--header-h)">
          <div className="container-x grid grid-cols-1 w-full items-center gap-9 pt-7 pb-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] lg:gap-16 lg:py-12">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.07] py-1.5 ps-3.5 pe-4 text-sm font-semibold text-white/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]">
                <span aria-hidden="true" className="live-dot" />
                {t.trust.emergency}
                <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />
                <MapPin aria-hidden="true" className="size-4 text-orange" />
                {site.address.district}
                {lang === 'ar' ? '، ' : ', '}
                {site.address.city}
              </p>
              <h1 className="lh-head mt-5 max-w-[19ch] text-[2.125rem] font-bold text-white sm:text-5xl lg:text-[3.4rem] ltr:font-extrabold">
                {headline}
                {accent && <span className="block text-orange">{accent}</span>}
              </h1>
              <p className="mt-5 max-w-xl text-lg/relaxed text-white/75">{t.hero.sub}</p>
              <CtaButtons location="hero" className="mt-8" large />
              <div className="mt-9 border-t border-white/10 pt-7">
                <TrustRow />
              </div>
            </div>
            <HeroStory label={t.home.sceneLabel} />
          </div>
        </div>
      </section>

      {/* Services rail: decorative, every name is a real link in the section below. */}
      <div aria-hidden="true" className="border-b border-line bg-white py-4">
        <div className="marquee" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center gap-10 pe-10">
                {[...railItems, ...railItems].map((item, i) => (
                  <li key={`${item.key}-${i}`} className="flex items-center gap-2.5 text-sm font-semibold whitespace-nowrap text-navy/70">
                    {item.icon ? (
                      <CategoryIcon icon={item.icon} className="size-4 text-orange-text" />
                    ) : (
                      <span className="size-1.5 rounded-full bg-orange" />
                    )}
                    {item.label}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="home-services" className="container-x py-14 lg:py-24">
        <SectionHead
          id="home-services"
          eyebrow={t.eyebrows.services}
          title={t.home.servicesTitle}
          lead={t.home.servicesLead}
          action={{ to: localizePath('/services', lang), label: t.home.allServices }}
        />
        {/* The three main services: one large tile and two beside it. */}
        <ul data-reveal="stagger" className="mt-9 grid grid-cols-1 gap-4 lg:mt-12 lg:grid-cols-12 lg:grid-rows-2">
          {primary.map((c, i) => (
            <li key={c.slug} className={i === 0 ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'}>
              <ServiceTile category={c} large={i === 0} />
            </li>
          ))}
        </ul>
        {/* The smaller services share one panel, split by hairlines instead of three more cards. */}
        {secondary.length > 0 && (
          <ul
            data-reveal="up"
            className="mt-4 grid grid-cols-1 divide-y divide-line overflow-hidden rounded-card border border-line bg-white md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse"
          >
            {secondary.map((c) => (
              <li key={c.slug}>
                <Link
                  to={localizePath(`/services/${c.slug}`, lang)}
                  className="group flex h-full items-center gap-4 p-4 transition-colors duration-300 hover:bg-bg sm:p-5"
                >
                  <span className={`grid size-16 shrink-0 place-items-center rounded-2xl ${categoryTone(c.icon).bg}`}>
                    <CategoryIllustration src={c.imageUrl} icon={c.icon} size={64} className="art-bob size-16" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg/snug font-bold text-navy">{c.name}</span>
                    <span className="text-sm text-muted">{t.common.servicesCount(c.serviceCount)}</span>
                  </span>
                  <ChevronLeft
                    aria-hidden="true"
                    className="size-5 shrink-0 text-navy/40 transition-[translate,color] duration-300 group-hover:text-orange-text ltr:-scale-x-100 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="border-y border-line bg-white">
        <WhyUs />
      </div>

      <section aria-labelledby="home-how" className="container-x py-14 lg:py-24">
        <SectionHead id="home-how" eyebrow={t.eyebrows.how} title={t.steps.title} />
        <div className="mt-10 lg:mt-14">
          <HowWeWork />
        </div>
      </section>

      {data.gallery.length > 0 && (
        <div className="border-y border-line bg-white">
          <section aria-labelledby="home-work" className="container-x py-14 lg:py-24">
            <SectionHead
              id="home-work"
              eyebrow={t.eyebrows.work}
              title={t.home.workTitle}
              lead={t.home.workLead}
              action={{ to: localizePath('/our-work', lang), label: t.home.allWork }}
            />
            <div className="mt-9 lg:mt-12">
              <Gallery items={data.gallery} categories={data.categories} limit={6} showFilter={false} feature />
            </div>
          </section>
        </div>
      )}

      {lang === 'en' && (
        <div className="container-x pt-14 lg:pt-24">
          <ExpatCard id="home-expat" className="mx-auto max-w-3xl" />
        </div>
      )}

      <section aria-labelledby="home-reviews" className="container-x py-14 lg:py-24">
        <SectionHead
          id="home-reviews"
          eyebrow={t.eyebrows.reviews}
          title={t.home.reviewsTitle}
          action={{ to: localizePath('/reviews', lang), label: t.common.seeAll }}
        />
        <div data-reveal="up" className="mt-9 lg:mt-12">
          <GoogleSummary google={data.google} />
          {reviewCards.length > 0 && (
            <div className="mt-5">
              <Carousel label={t.home.reviewsTitle}>{reviewCards}</Carousel>
            </div>
          )}
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <section aria-labelledby="home-areas" className="container-x py-14 lg:py-24">
          <SectionHead id="home-areas" eyebrow={t.eyebrows.areas} title={t.home.areasTitle} lead={t.home.areasLead} />
          <div className="mt-9 lg:mt-12">
            <AreasBlock />
          </div>
        </section>
      </div>

      {/* FAQ: heading and a WhatsApp nudge on one side, the questions on the other. */}
      <section aria-labelledby="home-faq" className="container-x grid grid-cols-1 gap-9 py-14 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
        <div data-reveal="up" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t.eyebrows.faq}</p>
          <h2 id="home-faq" className="lh-head mt-3 text-[1.75rem] font-bold sm:text-4xl lg:text-[2.625rem]">
            {t.common.faqTitle}
          </h2>
          <p className="mt-3 max-w-sm text-base/relaxed text-muted sm:text-lg/relaxed">{t.faqLead}</p>
          <WhatsAppLink message={{ kind: 'general' }} location="home_faq" className="btn btn-outline mt-6">
            <BrandIcon name="whatsapp" size={18} className="text-wa" />
            {t.common.askOnWhatsapp}
          </WhatsAppLink>
        </div>
        <Faq items={data.faq} />
      </section>

      <CtaBand />
    </>
  )
}

/** Home page tile for a main service: tinted corner, animated icon, illustration, and a lean towards the pointer. */
function ServiceTile({ category: c, large }: { category: Category; large: boolean }) {
  const { lang } = useSite()
  const t = useStrings()
  const tone = categoryTone(c.icon)
  return (
    <Link
      to={localizePath(`/services/${c.slug}`, lang)}
      data-tilt
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-white p-6 transition-shadow duration-500 hover:shadow-[0_30px_60px_-34px_rgb(11_37_69/0.5)] sm:p-8 ${
        large ? 'min-h-[19rem] lg:min-h-[32rem]' : 'min-h-[15rem]'
      }`}
    >
      <span aria-hidden="true" className="tile-glow absolute inset-0 -z-10" style={{ '--glow': categoryGlow(c.icon) } as CSSProperties} />
      <span className="grid size-11 place-items-center rounded-xl border border-line bg-white shadow-[0_6px_16px_-10px_rgb(11_37_69/0.4)]">
        <CategoryIcon icon={c.icon} className={`size-5 ${tone.fg} ${categoryFx(c.icon)}`} />
      </span>
      <h3 className={`mt-5 font-bold ${large ? 'text-2xl sm:text-[2rem]' : 'text-2xl'}`}>{c.name}</h3>
      <p className={`mt-2.5 text-[15px]/relaxed text-muted ${large ? 'max-w-[62%] line-clamp-4 lg:max-w-[30rem]' : 'max-w-[62%] line-clamp-3'}`}>{c.intro}</p>
      <span className="mt-auto flex items-center gap-3 pt-6 text-sm font-semibold text-navy">
        <span className="arrow-disc">
          <ArrowLeft aria-hidden="true" className="size-4 ltr:-scale-x-100" />
        </span>
        {t.common.servicesCount(c.serviceCount)}
      </span>
      {/* Never mirrored: only the corner it sits in follows the reading direction. */}
      <CategoryIllustration
        src={c.imageUrl}
        icon={c.icon}
        size={large ? 320 : 170}
        sizes={large ? '(min-width: 1024px) 320px, 150px' : '150px'}
        className={`art-bob pointer-events-none absolute end-3 bottom-3 ${large ? 'size-[150px] lg:end-6 lg:bottom-6 lg:size-[320px]' : 'size-[150px] lg:size-[170px]'}`}
      />
    </Link>
  )
}
