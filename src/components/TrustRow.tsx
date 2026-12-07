import { CalendarCheck, PackageCheck, Siren, Users } from 'lucide-react'
import { useSite, useStrings } from './site-context'

/**
 * «منذ 1999» · «+10 فنيين» · «طوارئ بعد الدوام» · «القطع من محلنا» — values come from settings.
 * Four across where the row has the full width; two across in the narrow hero column (1024–1279px).
 */
export function TrustRow({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const site = useSite()
  const t = useStrings()
  const dark = tone === 'dark'
  const items = [
    { icon: CalendarCheck, label: t.trust.since(site.sinceYear) },
    { icon: Users, label: t.trust.technicians(site.technicians) },
    { icon: Siren, label: t.trust.emergency },
    { icon: PackageCheck, label: t.trust.parts },
  ]
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm font-semibold sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 ${dark ? 'text-white/90' : 'text-navy'}`}>
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2.5">
          <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${dark ? 'bg-white/[0.07] ring-1 ring-white/10' : 'bg-navy/5'}`}>
            <Icon aria-hidden="true" className={`size-[18px] ${dark ? 'text-orange' : 'text-orange-text'}`} />
          </span>
          {label}
        </li>
      ))}
    </ul>
  )
}
