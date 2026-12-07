import { MapPin, Navigation, Store, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLoaderData } from 'react-router-dom'
import { AreasBlock } from '@/components/AreasMap'
import { DirectionsLink } from '@/components/ContactLinks'
import { CtaBand, HoursList, MapEmbed } from '@/components/HomeBlocks'
import { PageHeader } from '@/components/PageHeader'
import { Seo } from '@/components/Seo'
import { useSite, useStrings } from '@/components/site-context'
import { Section } from '@/components/ui/Section'
import type { AboutData } from '@/content/view'

/** About (brief §6.8): story, numbers, shop & team, where we are (map), service areas. */
export function Component() {
  const data = useLoaderData() as AboutData
  const site = useSite()
  const t = useStrings()
  const stats = [
    { value: String(site.sinceYear), label: t.about.stats.since },
    { value: plus(site.yearsInBuilding, site.lang), label: t.about.stats.years },
    { value: plus(site.technicians, site.lang), label: t.about.stats.technicians },
    { value: plus(site.areasCount, site.lang), label: t.about.stats.areas },
  ]

  return (
    <>
      <Seo title={t.pages.aboutTitle} description={t.pages.aboutDescription} />
      <PageHeader title={t.pages.aboutTitle} lead={t.about.lead} />

      <div className="container-x grid grid-cols-1 gap-10 py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-20">
        <section aria-labelledby="story-title" data-reveal="up">
          <p className="eyebrow">{t.trust.since(site.sinceYear)}</p>
          <h2 id="story-title" className="lh-head mt-3 text-[1.75rem] font-bold sm:text-4xl">
            {t.about.storyTitle}
          </h2>
          <div className="mt-5 max-w-[60ch] space-y-4 text-lg/relaxed text-ink [&>p:first-child]:text-xl/relaxed [&>p:first-child]:font-semibold [&>p:first-child]:text-navy">
            {data.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
        {/* One navy panel, four numbers split by hairlines. They count up when scrolled into view;
            the final value is always in the HTML. */}
        <ul data-reveal="up" className="blueprint grid grid-cols-2 self-start rounded-[26px] [&>li:nth-child(n+3)]:border-t [&>li:nth-child(even)]:border-s">
          {stats.map((s) => (
            <li key={s.label} className="flex flex-col justify-center border-white/10 p-6 sm:p-8">
              <span className="text-4xl font-extrabold text-white tabular-nums sm:text-5xl">
                <span dir="ltr" className="inline-block" data-count>
                  {s.value}
                </span>
              </span>
              <span className="mt-2 text-sm text-white/70">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal="stagger" className="container-x grid grid-cols-1 gap-6 pb-4 md:grid-cols-[1.15fr_1fr]">
        <PhotoCard image={site.images.aboutShop} icon={<Store className="size-12 text-navy/30" />} title={t.about.shopTitle} body={t.about.shopBody} />
        <PhotoCard image={site.images.aboutTeam} icon={<Users className="size-12 text-navy/30" />} title={t.about.teamTitle} body={t.about.teamBody} />
      </div>

      <Section id="where-title" title={t.about.whereTitle}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <MapEmbed />
          <div className="card space-y-5 p-6 sm:p-8">
            <div className="flex items-start gap-2">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-orange-text" />
              <div>
                <address className="text-lg font-semibold text-navy not-italic">{site.addressLine}</address>
                <p className="mt-1 text-sm text-muted">
                  {t.about.plusCode}: <span dir="ltr">{site.plusCode}</span>
                </p>
              </div>
            </div>
            <HoursList />
            <DirectionsLink location="about_where" className="btn btn-navy">
              <Navigation aria-hidden="true" className="size-5" />
              {t.cta.directions}
            </DirectionsLink>
          </div>
        </div>
      </Section>

      <div className="border-y border-line bg-white">
        <Section id="about-areas" title={t.home.areasTitle} lead={t.home.areasLead}>
          <AreasBlock />
        </Section>
      </div>

      <CtaBand />
    </>
  )
}

const plus = (n: number, lang: 'ar' | 'en') => (lang === 'ar' ? `+${n}` : `${n}+`)

function PhotoCard({ image, icon, title, body }: { image: string | null; icon: ReactNode; title: string; body: string }) {
  return (
    <article className="card h-full overflow-hidden">
      {image ? (
        <img src={image} alt={title} width={800} height={600} loading="lazy" decoding="async" className="aspect-[4/3] w-full bg-bg object-cover" />
      ) : (
        // Short banner until the real photo is uploaded from the admin panel.
        <div aria-hidden="true" className="grid aspect-[16/6] w-full place-items-center bg-[linear-gradient(135deg,var(--bg),#E9EEF4)]">
          {icon}
        </div>
      )}
      <div className="p-6">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-2 leading-relaxed text-muted">{body}</p>
      </div>
    </article>
  )
}
