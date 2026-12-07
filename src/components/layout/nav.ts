import type { Strings } from '@/i18n/strings'

type NavKey = keyof Strings['nav']

/**
 * Products page in the menus (owner 2026-12-05: hide it until items with photos and prices are
 * added). While false, the page still opens at its URL but is noindex and left out of the sitemap.
 */
export const SHOW_PRODUCTS = false

/** Header navigation, in order (brief §6). Paths are language-neutral. */
export const HEADER_NAV: { key: NavKey; path: string }[] = [
  { key: 'home', path: '/' },
  { key: 'services', path: '/services' },
  { key: 'ourWork', path: '/our-work' },
  { key: 'reviews', path: '/reviews' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
]

/** Footer "Links" column. */
export const FOOTER_NAV: { key: NavKey; path: string }[] = [
  { key: 'ourWork', path: '/our-work' },
  ...(SHOW_PRODUCTS ? [{ key: 'products' as const, path: '/products' }] : []),
  { key: 'business', path: '/business' },
  { key: 'reviews', path: '/reviews' },
  { key: 'about', path: '/about' },
  { key: 'contact', path: '/contact' },
  { key: 'privacy', path: '/privacy' },
]
