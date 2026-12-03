import { Globe, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { localizePath, otherLang, switchLangPath } from '@/i18n/lang'
import { CallLink, WhatsAppLink } from '../ContactLinks'
import { BrandIcon } from '../icons/BrandIcon'
import { useContextualCta, useSite, useStrings } from '../site-context'
import { Logo } from './Logo'
import { HEADER_NAV } from './nav'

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
              {HEADER_NAV.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={localizePath(item.path, lang)}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `rounded-xl px-2.5 py-2 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-navy/5 hover:text-navy ${
                        isActive ? 'bg-navy/6 text-navy' : 'text-muted'
                      }`
                    }
                  >
                    {t.nav[item.key]}
                  </NavLink>
                </li>
              ))}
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

/**
 * Small-screen menu built on <details>, so it opens even before JavaScript loads.
 * With JavaScript it also closes on navigation, outside click and Escape.
 */
function MobileMenu() {
  const { lang } = useSite()
  const t = useStrings()
  const { pathname } = useLocation()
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

  const items = [...HEADER_NAV, { key: 'products' as const, path: '/products' }]

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-xl text-navy transition-colors duration-200 hover:bg-navy/5">
        <span className="sr-only">{t.menu}</span>
        <Menu aria-hidden="true" className="size-6 group-open:hidden" />
        <X aria-hidden="true" className="hidden size-6 group-open:block" />
      </summary>
      <nav
        aria-label={t.mainNav}
        className="absolute -end-1.5 top-full mt-3 w-[min(88vw,320px)] origin-top rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgb(7_26_51/0.45)]"
      >
        <ul>
          {items.map((item) => (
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
          ))}
        </ul>
      </nav>
    </details>
  )
}
