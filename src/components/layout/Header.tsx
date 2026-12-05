import { ArrowLeft, ChevronDown, ChevronLeft, Globe, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { localizePath, otherLang, switchLangPath } from '@/i18n/lang'
import { CategoryIcon, CategoryIllustration, categoryTone } from '../CategoryIcon'
import { CallLink, WhatsAppLink } from '../ContactLinks'
import { BrandIcon } from '../icons/BrandIcon'
import { useContextualCta, useSite, useStrings } from '../site-context'
import { Logo } from './Logo'
import { HEADER_NAV, SHOW_PRODUCTS } from './nav'

export function Header() {
  const { lang, phoneDisplay } = useSite()
  const t = useStrings()
  const cta = useContextualCta()
  const { pathname } = useLocation()

  return (
    // Floating pill: the page (navy hero, title bands) runs underneath it. Solid white at the
    // top of the page, frosted glass after 40px of scroll (html[data-scrolled], styles/index.css).
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="container-x pt-2.5 lg:pt-3.5">
        <div className="header-pill pointer-events-auto flex h-14 items-center gap-2 rounded-2xl ps-3 pe-1.5 lg:h-16 lg:gap-3 lg:rounded-[20px] lg:ps-5 lg:pe-2.5">
          <Link to={localizePath('/', lang)} className="min-w-0 shrink rounded-md" aria-label={t.nav.home}>
            {/* Smaller under 360px so logo + language + menu fit a 320px phone. */}
            <Logo className="h-8 w-auto min-[360px]:h-10 lg:h-11" />
          </Link>

          <nav aria-label={t.mainNav} className="ms-3 hidden lg:block xl:ms-7">
            <ul className="flex items-center gap-0.5">
              {HEADER_NAV.map((item) =>
                item.key === 'services' ? (
                  <ServicesMenu key={item.key} />
                ) : (
                  <li key={item.key}>
                    <NavLink to={localizePath(item.path, lang)} end={item.path === '/'} className={navLinkClass}>
                      {t.nav[item.key]}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-1.5 lg:gap-2">
            <Link
              to={switchLangPath(pathname)}
              lang={otherLang(lang)}
              hrefLang={otherLang(lang) === 'ar' ? 'ar-SA' : 'en'}
              aria-label={t.switchLang.aria}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-2 text-sm font-semibold whitespace-nowrap text-navy transition-colors duration-200 hover:bg-navy/5 min-[360px]:px-2.5"
            >
              <Globe aria-hidden="true" className="size-4 text-orange-text" />
              {t.switchLang.label}
            </Link>

            {/* Between 1024 and 1280px the full menu needs the room; WhatsApp stays. */}
            <CallLink location="header" className="btn btn-outline btn-sm hidden md:inline-flex lg:hidden xl:inline-flex">
              <Phone aria-hidden="true" className="size-4" />
              <span dir="ltr">{phoneDisplay}</span>
            </CallLink>

            <WhatsAppLink
              message={cta.message}
              location="header"
              category={cta.category}
              service={cta.service}
              className="btn btn-wa btn-sm pulse-ring hidden md:inline-flex"
            >
              <BrandIcon name="whatsapp" size={18} />
              {t.cta.whatsapp}
            </WhatsAppLink>

            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  )
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-navy/5 hover:text-navy ${
    isActive ? 'bg-navy/6 text-navy' : 'text-muted'
  }`

/**
 * Desktop "Services" item: the link still goes to the services page, and a panel with the
 * categories drops down on hover or keyboard focus (main services with their illustrations on
 * one side, the smaller ones and "All services" on the other).
 *
 * The panel is always in the HTML (real links for search engines); it is only hidden. Before
 * JavaScript loads, plain CSS :hover / :focus-within opens it; afterwards this component does,
 * so it can also close on Escape, after a short leave delay, and when a link is followed.
 */
function ServicesMenu() {
  const site = useSite()
  const t = useStrings()
  const { lang } = site
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const item = useRef<HTMLLIElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const primary = site.nav.filter((c) => c.isPrimary)
  const secondary = site.nav.filter((c) => !c.isPrimary)

  const show = () => {
    window.clearTimeout(closeTimer.current)
    setOpen(true)
  }
  // A short delay, so moving the pointer from the link down into the panel never closes it.
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(false), 160)
  }
  const onBlur = (e: FocusEvent<HTMLLIElement>) => {
    if (!item.current?.contains(e.relatedTarget as Node | null)) setOpen(false)
  }
  const onKeyDown = (e: ReactKeyboardEvent<HTMLLIElement>) => {
    if (e.key !== 'Escape' || !open) return
    setOpen(false)
    item.current?.querySelector<HTMLAnchorElement>(':scope > a')?.focus()
  }

  useEffect(() => setReady(true), [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <li
      ref={item}
      className="services-item relative"
      data-js={ready ? '' : undefined}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onFocus={show}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <NavLink to={localizePath('/services', lang)} className={navLinkClass} aria-haspopup="true" aria-expanded={open}>
        {t.nav.services}
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </NavLink>

      <div className="services-menu" data-open={open ? '' : undefined}>
        <div className="grid w-[min(92vw,660px)] grid-cols-[minmax(0,1fr)_230px] gap-2 rounded-[22px] border border-line bg-white p-2.5 shadow-[0_30px_70px_-30px_rgb(7_26_51/0.6)]">
          <div className="p-2">
            <p className="eyebrow sm-item px-2.5">{t.eyebrows.services}</p>
            <ul className="mt-2.5">
              {primary.map((c, i) => (
                <li key={c.slug} className="sm-item" style={{ '--i': i + 1 } as CSSProperties}>
                  <Link
                    to={localizePath(`/services/${c.slug}`, lang)}
                    className="group flex items-center gap-4 rounded-2xl p-2.5 transition-colors duration-200 hover:bg-bg"
                  >
                    <span className={`grid size-14 shrink-0 place-items-center rounded-2xl ${categoryTone(c.icon).bg}`}>
                      <CategoryIllustration src={c.imageUrl} icon={c.icon} size={56} className="art-bob size-14" />
                    </span>
                    <span className="min-w-0 flex-1 text-[17px]/snug font-bold text-navy">{c.name}</span>
                    <ChevronLeft
                      aria-hidden="true"
                      className="size-5 shrink-0 text-orange-text opacity-0 transition-[opacity,translate] duration-300 group-hover:opacity-100 ltr:-translate-x-2 ltr:-scale-x-100 ltr:group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-2xl bg-tint p-3">
            <p className="sm-item px-2 pt-1 text-xs font-bold text-muted" style={{ '--i': 2 } as CSSProperties}>
              {t.category.other}
            </p>
            <ul className="mt-2">
              {secondary.map((c, i) => (
                <li key={c.slug} className="sm-item" style={{ '--i': i + 3 } as CSSProperties}>
                  <Link
                    to={localizePath(`/services/${c.slug}`, lang)}
                    className="flex items-center gap-3 rounded-xl p-2 text-[15px] font-semibold text-navy transition-colors duration-200 hover:bg-white"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white">
                      <CategoryIcon icon={c.icon} className="size-[18px] text-orange-text" />
                    </span>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to={localizePath('/services', lang)}
              className="arrow-link sm-item mt-auto justify-between border-t border-navy/10 px-2 pt-3 text-[15px]"
              style={{ '--i': 6 } as CSSProperties}
            >
              {t.home.allServices}
              <span className="arrow-disc">
                <ArrowLeft aria-hidden="true" className="size-4 ltr:-scale-x-100" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </li>
  )
}

/**
 * Small-screen menu built on <details>, so it opens even before JavaScript loads.
 * With JavaScript it also closes on navigation, outside click and Escape.
 */
function MobileMenu() {
  const site = useSite()
  const { lang } = site
  const t = useStrings()
  const { pathname } = useLocation()
  const inServices = /^(\/en)?\/services(\/|$)/.test(pathname)
  const ref = useRef<HTMLDetailsElement>(null)
  const lastPath = useRef(pathname)

  // Close after navigating — but not on first mount, or a menu opened before hydration
  // finished would snap shut.
  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    if (ref.current) ref.current.open = false
  }, [pathname])

  useEffect(() => {
    const details = ref.current
    if (!details) return
    const close = () => (details.open = false)
    const onPointer = (e: PointerEvent) => {
      if (details.open && !details.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (details.open && e.key === 'Escape') {
        close()
        details.querySelector('summary')?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const items = [...HEADER_NAV, ...(SHOW_PRODUCTS ? [{ key: 'products' as const, path: '/products' }] : [])]

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl text-navy transition-colors duration-200 hover:bg-navy/5">
        <span className="sr-only">{t.menu}</span>
        <Menu aria-hidden="true" className="size-6 group-open:hidden" />
        <X aria-hidden="true" className="hidden size-6 group-open:block" />
      </summary>
      <nav
        aria-label={t.mainNav}
        className="absolute -end-1.5 top-full mt-3 max-h-[calc(100dvh-10.5rem)] w-[min(88vw,320px)] origin-top overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgb(7_26_51/0.45)]"
      >
        <ul>
          {items.map((item) =>
            item.key === 'services' ? (
              // Services opens a sub-list of the categories (works without JavaScript too).
              <li key={item.key}>
                <details className="details-anim group/sub">
                  <summary
                    className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-base font-semibold hover:bg-bg ${
                      inServices ? 'text-navy' : 'text-ink'
                    }`}
                  >
                    {t.nav.services}
                    <ChevronDown aria-hidden="true" className="size-5 text-orange-text transition-transform duration-300 group-open/sub:rotate-180" />
                  </summary>
                  <ul className="mx-2 mb-2 rounded-xl bg-bg p-1.5">
                    {site.nav.map((c) => (
                      <li key={c.slug}>
                        <NavLink
                          to={localizePath(`/services/${c.slug}`, lang)}
                          className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-2.5 py-2 text-[15px] font-semibold hover:bg-white ${isActive ? 'bg-white text-navy' : 'text-ink'}`
                          }
                        >
                          <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${categoryTone(c.icon).bg}`}>
                            <CategoryIllustration src={c.imageUrl} icon={c.icon} size={40} className="size-10" />
                          </span>
                          {c.name}
                        </NavLink>
                      </li>
                    ))}
                    <li>
                      <NavLink
                        to={localizePath('/services', lang)}
                        end
                        className="mt-1 flex items-center justify-between rounded-lg border-t border-line px-2.5 py-2.5 text-[15px] font-semibold text-orange-text hover:bg-white"
                      >
                        {t.home.allServices}
                        <ChevronLeft aria-hidden="true" className="size-4 ltr:-scale-x-100" />
                      </NavLink>
                    </li>
                  </ul>
                </details>
              </li>
            ) : (
              <li key={item.key}>
                <NavLink
                  to={localizePath(item.path, lang)}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-semibold hover:bg-bg ${isActive ? 'bg-bg text-navy' : 'text-ink'}`
                  }
                >
                  {t.nav[item.key]}
                </NavLink>
              </li>
            ),
          )}
        </ul>
      </nav>
    </details>
  )
}
