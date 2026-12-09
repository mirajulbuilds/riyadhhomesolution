import { ShieldCheck, Tag } from 'lucide-react'
import type { PriceRow } from '@/content/offer'
import { useSite } from './site-context'

const L = {
  ar: {
    title: 'أسعار تقريبية تبدأ من',
    from: (n: number) => `من ${n} ريال`,
    note: 'أسعار تقريبية لأجرة تركيب قطعة واحدة، شاملة ضريبة القيمة المضافة، والقطع بسعرها من محلنا. إذا كانت القطع كثيرة أو العمل أكبر، نتفق معك على سعر إجمالي بعد معاينة العمل وقبل أن نبدأ، ولا نحدد السعر بالتخمين.', // review-ar
    visit: 'رسوم الزيارة 30 ريال للأحياء القريبة من محلنا و50 ريال للأبعد، وتُخصم من الفاتورة إذا نفذنا العمل.', // review-ar
    guarantee: 'الضمان',
  },
  en: {
    title: 'Approximate starting prices',
    from: (n: number) => `from SAR ${n}`,
    note: 'Approximate labour for one item, including VAT; parts are extra, at our shop price. For several items or a bigger job we agree one total price after seeing the work and before we start, never by guesswork.',
    visit: 'Visit fee: SAR 30 for areas near our shop, SAR 50 further out, taken off the bill if we do the job.',
    guarantee: 'Our guarantee',
  },
} as const

/** "From X SAR" list for common jobs (content/offer.ts). Renders nothing without rows. */
export function StartingPrices({ rows, id, className = '' }: { rows: PriceRow[]; id: string; className?: string }) {
  const { lang } = useSite()
  const s = L[lang]
  if (rows.length === 0) return null
  return (
    <section aria-labelledby={id} className={`card p-5 sm:p-8 ${className}`}>
      <h2 id={id} className="flex items-center gap-2 text-xl font-bold">
        <Tag aria-hidden="true" className="size-5 text-orange-text" />
        {s.title}
      </h2>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((p) => (
          <li key={p.key} className="flex items-center justify-between gap-4 py-3">
            <span className="min-w-0">{p.label}</span>
            {p.price != null ? (
              <span className="shrink-0 font-bold text-navy">{s.from(p.price)}</span>
            ) : (
              <span className="min-w-0 text-end text-sm font-bold break-words text-orange-text">[{p.placeholder}]</span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-bold text-navy">{s.visit}</p>
      <p className="mt-2 text-sm text-muted">{s.note}</p>
    </section>
  )
}

/** The guarantee statement (content/offer.ts). Renders nothing until the owner has given it. */
export function GuaranteeCard({ text, id, className = '' }: { text: string | null; id: string; className?: string }) {
  const { lang } = useSite()
  if (!text) return null
  return (
    <section aria-labelledby={id} className={`card p-5 sm:p-8 ${className}`}>
      <h2 id={id} className="flex items-center gap-2 text-xl font-bold">
        <ShieldCheck aria-hidden="true" className="size-5 text-wa" />
        {L[lang].guarantee}
      </h2>
      <p className="mt-3 text-base/relaxed">{text}</p>
    </section>
  )
}
