/** Public origin without a trailing slash, e.g. https://riyadhhomesolution.com */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://riyadhhomesolution.com').replace(/\/+$/, '')

/** '/services/plumbing' → 'https://riyadhhomesolution.com/services/plumbing' */
/** '#business' node every page-level block points at (BusinessJsonLd). */
export const BUSINESS_ID = `${SITE_URL}/#business`

/** Branded share image (Open Graph / Twitter), made by `npm run og`. */
export const OG_IMAGE = { path: '/brand/og-default.png', width: 1200, height: 630 } as const

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
