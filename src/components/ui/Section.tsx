import { ArrowLeft, ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface HeadProps {
  id: string
  /** Small label above the title. */
  eyebrow?: string
  title: string
  lead?: string
  /** "See all" style link shown beside the heading. */
  action?: { to: string; label: string }
  className?: string
}

/** Section heading block: eyebrow, H2, lead, optional link. Fades up once when it scrolls in. */
export function SectionHead({ id, eyebrow, title, lead, action, className = '' }: HeadProps) {
  return (
    <div data-reveal="up" className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-5 ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className={`lh-head text-[1.75rem] font-bold sm:text-4xl lg:text-[2.625rem] ${eyebrow ? 'mt-3' : ''}`}>
          {title}
        </h2>
        {lead && <p className="mt-3 max-w-xl text-base/relaxed text-muted sm:text-lg/relaxed">{lead}</p>}
      </div>
      {action && <DiscLink to={action.to}>{action.label}</DiscLink>}
    </div>
  )
}

interface Props extends HeadProps {
  children: ReactNode
}

/** A page section with a heading block and its content. */
export function Section({ className = '', children, ...head }: Props) {
  return (
    <section aria-labelledby={head.id} className={`container-x py-14 lg:py-20 ${className}`}>
      <SectionHead {...head} />
      <div className="mt-9 lg:mt-12">{children}</div>
    </section>
  )
}

/** Text link with a chevron that points in the reading direction. */
export function ArrowLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`inline-flex items-center gap-1 font-semibold text-orange-text hover:underline ${className}`}>
      {children}
      <ChevronLeft aria-hidden="true" className="size-4 ltr:-scale-x-100" />
    </Link>
  )
}

/** Larger link: label + an orange disc whose arrow nudges forward on hover. */
export function DiscLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`arrow-link ${className}`}>
      {children}
      <span className="arrow-disc">
        <ArrowLeft aria-hidden="true" className="size-4 ltr:-scale-x-100" />
      </span>
    </Link>
  )
}
