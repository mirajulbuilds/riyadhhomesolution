import { ChevronLeft } from 'lucide-react'
import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { absoluteUrl } from '@/lib/site-url'
import { JsonLd } from '../JsonLd'
import { useStrings } from '../site-context'

export interface Crumb {
  label: string
  /** Omit for the current page. */
  to?: string
}

/** `inverted`: light text, for a navy band. */
export function Breadcrumbs({ items, inverted = false }: { items: Crumb[]; inverted?: boolean }) {
  const t = useStrings()
  const { pathname } = useLocation()
  // BreadcrumbList for search results; the last item is the page itself.
  const list = {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.to ?? pathname),
    })),
  }
  return (
    <nav aria-label={t.breadcrumb} className={`text-sm ${inverted ? 'text-white/70' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <Fragment key={`${item.label}-${i}`}>
            {i > 0 && (
              <li aria-hidden="true">
                <ChevronLeft className="size-3.5 ltr:-scale-x-100" />
              </li>
            )}
            <li>
              {item.to ? (
                <Link to={item.to} className={`hover:underline ${inverted ? 'hover:text-white' : 'hover:text-navy'}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={`font-semibold ${inverted ? 'text-white' : 'text-navy'}`}>
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
      <JsonLd data={list} />
    </nav>
  )
}
