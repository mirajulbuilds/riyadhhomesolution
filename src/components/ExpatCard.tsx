import { Check, Globe } from 'lucide-react'

/*
 * English pages only: what expat customers ask about first. Every point confirmed true by the
 * owner on 2026-12-05 (he speaks English himself and handles these customers).
 */
const POINTS = [
  'You can talk to us in English, on WhatsApp or by phone',
  'A fixed price agreed with you before any work starts',
  'An invoice for every job',
  'We arrive at the time we agree',
]

export function ExpatCard({ id, className = '' }: { id: string; className?: string }) {
  return (
    <section aria-labelledby={id} className={`card p-5 sm:p-8 ${className}`}>
      <h2 id={id} className="flex items-center gap-2 text-xl font-bold">
        <Globe aria-hidden="true" className="size-5 text-orange-text" />
        English-speaking service
      </h2>
      <ul className="mt-4 space-y-2.5">
        {POINTS.map((p) => (
          <li key={p} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-wa/10">
              <Check aria-hidden="true" className="size-3.5 text-wa" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}
