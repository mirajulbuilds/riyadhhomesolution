import type { ReactNode } from 'react'
import { localizePath } from '@/i18n/lang'
import { Breadcrumbs } from './ui/Breadcrumbs'
import { useSite, useStrings } from './site-context'

/**
 * Title band at the top of inner pages: breadcrumb (Home › title), H1, lead, extras — on the
 * navy "blueprint" surface, running under the floating header. `overlap` leaves room for a
 * white panel that overlaps the band's lower edge (services hub).
 */
export function PageHeader({
  title,
  lead,
  overlap = false,
  children,
}: {
  title: string
  lead?: string
  overlap?: boolean
  children?: ReactNode
}) {
  const { lang } = useSite()
  const t = useStrings()
  return (
    <div className="blueprint under-header">
      <div className={`container-x relative pt-7 lg:pt-10 ${overlap ? 'pb-24 sm:pb-32' : 'pb-10 lg:pb-14'}`}>
        <Breadcrumbs items={[{ label: t.nav.home, to: localizePath('/', lang) }, { label: title }]} inverted />
        <h1 className="mt-5 max-w-3xl lh-head text-[2rem] font-bold text-white sm:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg/relaxed text-white/75">{lead}</p>}
        {children}
      </div>
    </div>
  )
}
