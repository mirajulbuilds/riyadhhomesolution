import { Building2, Check, ClipboardList, Package, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { CtaButtons } from '@/components/CtaButtons'
import { CtaBand } from '@/components/HomeBlocks'
import { Seo } from '@/components/Seo'
import { GuaranteeCard } from '@/components/StartingPrices'
import { useContextualCta, useSite } from '@/components/site-context'
import { GUARANTEE } from '@/content/offer'

/*
 * For businesses (owner 2026-12-05): materials from the shop and maintenance for compounds,
 * offices and real estate offices. Only what the owner confirmed: the shop's stock, the team,
 * visits on call or on an agreed schedule, price agreed first, an invoice for every job.
 * No delivery, contract or response-time promises.
 */
const C = {
  ar: {
    seoTitle: 'مواد وصيانة للمجمعات والمكاتب في الرياض', // review-ar
    seoDescription:
      'محل لمواد السباكة والكهرباء في غرناطة منذ 1999 وفريق من أكثر من 10 فنيين: توريد مواد وصيانة سباكة وكهرباء وكاميرات للمجمعات والمكاتب ومكاتب العقار.', // review-ar
    eyebrow: 'للشركات والمجمعات', // review-ar
    h1: 'مواد وصيانة للمجمعات والمكاتب في الرياض', // review-ar
    lead: 'محل لمواد السباكة والكهرباء في حي غرناطة منذ 1999، ومعه فريق من أكثر من 10 فنيين. نوفّر لك المواد ونتابع صيانة وحداتك في مكان واحد.', // review-ar
    whoTitle: 'لمن هذه الخدمة', // review-ar
    who: ['المجمعات السكنية', 'المباني والمكاتب', 'مكاتب العقار وملاك العقارات'], // review-ar
    supplyTitle: 'توريد المواد من محلنا', // review-ar
    supplyBody: 'أرسل لنا قائمة المواد عبر واتساب، ونرد عليك بالمتوفر والسعر.', // review-ar
    supply: [
      'محابس وخلاطات وشطافات ولي', // review-ar
      'سخانات وقطعها', // review-ar
      'إنارة: سبوت لايت وبانيل ولمبات', // review-ar
      'مفاتيح وأفياش وقواطع الطبلون', // review-ar
      'كاميرات وإنتركم', // review-ar
    ],
    maintTitle: 'صيانة الوحدات', // review-ar
    maintBody:
      'سباكة وكهرباء وكاميرات لوحداتك: عند الطلب حين يبلّغ المستأجر عن مشكلة، أو بزيارات منتظمة نتفق عليها معك، مثل زيارة شهرية.', // review-ar
    maint: [
      'فنيون من فريقنا والقطع من محلنا', // review-ar
      'السعر نتفق عليه قبل بدء العمل', // review-ar
      'فاتورة لكل عمل', // review-ar
    ],
    howTitle: 'كيف نبدأ', // review-ar
    how: [
      'راسلنا على واتساب: نوع العقار وعدد الوحدات وما تحتاجه.', // review-ar
      'نتفق معك على المواد أو مواعيد الزيارات والأسعار.', // review-ar
      'ننفّذ العمل ونرسل لك الفاتورة.', // review-ar
    ],
  },
  en: {
    seoTitle: 'Materials & maintenance for compounds and offices',
    seoDescription:
      'A plumbing and electrical supplies shop in Ghirnatah since 1999 with 10+ technicians: materials supply and plumbing, electrical and CCTV maintenance for compounds, offices and real estate offices.',
    eyebrow: 'For businesses',
    h1: 'Materials and maintenance for compounds and offices in Riyadh',
    lead: 'A plumbing and electrical supplies shop in Ghirnatah since 1999, with a team of more than 10 technicians. Your materials and the upkeep of your units from one place.',
    whoTitle: 'Who it is for',
    who: ['Residential compounds', 'Office buildings', 'Real estate offices and landlords'],
    supplyTitle: 'Materials from our shop',
    supplyBody: 'Send us your list on WhatsApp and we reply with what is in stock and the price.',
    supply: [
      'Valves, mixer taps, bidet sprayers and hoses',
      'Water heaters and their parts',
      'Lighting: spotlights, panel lights and bulbs',
      'Switches, sockets and breakers',
      'Cameras and intercoms',
    ],
    maintTitle: 'Maintenance for your units',
    maintBody:
      'Plumbing, electrical and CCTV for your units: on call when a tenant reports a problem, or regular visits on a schedule we agree with you, such as monthly.',
    maint: ['Our own technicians, parts from our shop', 'The price agreed before work starts', 'An invoice for every job'],
    howTitle: 'How to start',
    how: [
      'Message us on WhatsApp: the type of property, the number of units and what you need.',
      'We agree the materials or the visit schedule and the prices with you.',
      'We do the work and send you the invoice.',
    ],
  },
} as const

export function Component() {
  const site = useSite()
  const cta = useContextualCta()
  const s = C[site.lang]
  return (
    <>
      <Seo title={s.seoTitle} description={s.seoDescription} />

      <section className="-mt-(--header-h) bg-navy blueprint pt-(--header-h)">
        <div className="container-x py-10 lg:py-16">
          <p className="eyebrow text-orange">{s.eyebrow}</p>
          <h1 className="lh-head mt-3 max-w-[24ch] text-[2rem] font-bold text-white sm:text-5xl">{s.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg/relaxed text-white/75">{s.lead}</p>
          <CtaButtons message={cta.message} location="business_hero" className="mt-7" large />
        </div>
      </section>

      <div className="container-x grid grid-cols-1 gap-6 py-10 lg:grid-cols-2 lg:py-14">
        <Card icon={<Building2 aria-hidden="true" className="size-5 text-orange-text" />} title={s.whoTitle} id="biz-who">
          <Ticks items={s.who} />
        </Card>
        <Card icon={<Package aria-hidden="true" className="size-5 text-orange-text" />} title={s.supplyTitle} id="biz-supply">
          <p className="mt-3 text-muted">{s.supplyBody}</p>
          <Ticks items={s.supply} />
        </Card>
        <Card icon={<Wrench aria-hidden="true" className="size-5 text-orange-text" />} title={s.maintTitle} id="biz-maint">
          <p className="mt-3 text-muted">{s.maintBody}</p>
          <Ticks items={s.maint} />
        </Card>
        <Card icon={<ClipboardList aria-hidden="true" className="size-5 text-orange-text" />} title={s.howTitle} id="biz-how">
          <ol className="mt-4 space-y-3">
            {s.how.map((step, i) => (
              <li key={step} className="flex items-start gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </Card>
        <GuaranteeCard text={GUARANTEE ? GUARANTEE[site.lang] : null} id="biz-guarantee" />
      </div>

      <CtaBand />
    </>
  )
}

function Card({ icon, title, id, children }: { icon: ReactNode; title: string; id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="card p-5 sm:p-8">
      <h2 id={id} className="flex items-center gap-2 text-xl font-bold">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  )
}

function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wa/10">
            <Check aria-hidden="true" className="size-3.5 text-wa" />
          </span>
          {i}
        </li>
      ))}
    </ul>
  )
}
