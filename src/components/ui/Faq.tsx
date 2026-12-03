import { Plus } from 'lucide-react'
import type { Faq as FaqItem } from '@/content/types'
import { JsonLd } from '../JsonLd'

/**
 * FAQ accordion on <details>: works without JavaScript and is keyboard accessible. Also emits
 * the FAQPage structured data for the same questions (one FAQ block per page).
 */
export function Faq({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null
  return (
    <div data-reveal="up" className="divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
      {items.map((item) => (
        <details key={item.q} className="faq-item group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-start font-semibold text-navy transition-colors duration-200 hover:bg-bg sm:px-7 sm:text-lg">
            <span>{item.q}</span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy/5 transition-[background-color,rotate] duration-300 group-open:rotate-45 group-open:bg-orange">
              <Plus aria-hidden="true" className="size-4 text-navy" />
            </span>
          </summary>
          <p className="max-w-[68ch] px-5 pb-6 leading-relaxed text-muted sm:px-7">{item.a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
    </div>
  )
}
