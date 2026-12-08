import type { Lang } from '@/i18n/lang'
import type {
  Category,
  CategoryRow,
  CategorySummary,
  Faq,
  FaqRow,
  GalleryItem,
  GoogleSummary,
  Product,
  Review,
  ServiceCard,
  ServiceDetail,
  ServiceRow,
  Site,
  SiteContent,
} from './types'
import { GUARANTEE, LANDING_PAGES, priceRows, startingPrice } from './offer'
import { MANUAL_GOOGLE_REVIEWS } from './google-reviews-manual'
import { servicePhoto } from './service-photos'

/*
 * Turns bilingual database rows into one-language view models, and builds the data each
 * route loader returns. Runs at build time only; pages import just the `*Data` types.
 */

/** row.name_ar / row.name_en → the value for `lang` ('' when empty). */
function pick(row: object, key: string, lang: Lang): string {
  const value = (row as Record<string, unknown>)[`${key}_${lang}`]
  return typeof value === 'string' ? value : ''
}

function pickList(row: object, key: string, lang: Lang): string[] {
  const value = (row as Record<string, unknown>)[`${key}_${lang}`]
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.trim() !== '') : []
}

/** Paragraphs are separated by a blank line in the database. */
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)

const faqs = (rows: FaqRow[] | null | undefined, lang: Lang): Faq[] =>
  (rows ?? [])
    .map((f) => ({ q: lang === 'ar' ? f.q_ar : f.q_en, a: lang === 'ar' ? f.a_ar : f.a_en }))
    .filter((f) => f.q && f.a)

/* ----------------------------- site ----------------------------- */

export function toSite(content: SiteContent, lang: Lang): Site {
  const s = content.settings
  const address = {
    street: s.address.street[lang],
    district: s.address.district[lang],
    city: s.address.city[lang],
    postalCode: s.address.postal_code,
    country: s.address.country,
  }
  const sep = lang === 'ar' ? '، ' : ', '
  return {
    lang,
    brand: s.brand[lang],
    alternateBrand: s.brand[lang === 'ar' ? 'en' : 'ar'],
    phoneDisplay: s.phone_display,
    phoneE164: s.phone_e164,
    whatsappNumber: s.whatsapp_number.replace(/\D/g, ''),
    address,
    addressLine: `${address.street}${sep}${address.district}${sep}${address.city} ${address.postalCode}`,
    plusCode: s.plus_code,
    mapsUrl: s.maps_url,
    geo: { lat: s.shop_lat, lng: s.shop_lng },
    hours: s.hours,
    hoursNote: s.hours_note?.[lang]?.trim() ?? '',
    emergency: s.emergency[lang],
    sinceYear: s.since_year,
    yearsInBuilding: s.years_in_building,
    technicians: s.technicians,
    areasCount: s.areas_count > 0 ? s.areas_count : s.service_areas.length,
    areas: s.service_areas.map((a) => ({ key: a.key, name: a[lang], lat: a.lat, lng: a.lng })),
    areasNote: s.service_areas_note[lang],
    images: {
      aboutShop: s.site_images?.about_shop?.trim() || null,
      aboutTeam: s.site_images?.about_team?.trim() || null,
    },
    social: (['facebook', 'instagram', 'tiktok', 'snapchat'] as const)
      .map((name) => ({ name, url: s.social[name]?.trim() ?? '' }))
      .filter((x) => x.url !== ''),
    googlePlaceId: s.google_place_id,
    nav: content.categories.map((c) => ({
      slug: c.slug,
      name: pick(c, 'name', lang),
      isPrimary: c.is_primary,
      icon: c.icon,
      imageUrl: c.image_url,
    })),
    buildYear: new Date().getFullYear(),
  }
}

/* -------------------------- categories -------------------------- */

export function toCategorySummary(row: CategoryRow, lang: Lang): CategorySummary {
  const name = pick(row, 'name', lang)
  return {
    slug: row.slug,
    name,
    headline: pick(row, 'headline', lang) || name,
    intro: pick(row, 'intro', lang),
    icon: row.icon,
    imageUrl: row.image_url,
    isPrimary: row.is_primary,
    waMessage: pick(row, 'wa_message', lang).trim(),
  }
}

export function toCategory(row: CategoryRow, lang: Lang): Category {
  const summary = toCategorySummary(row, lang)
  return {
    ...summary,
    metaDescription: pick(row, 'meta_description', lang) || summary.intro,
    covers: pickList(row, 'covers', lang),
    faq: faqs(row.faq, lang),
  }
}

/* --------------------------- services --------------------------- */

export function toServiceCard(row: ServiceRow, categorySlug: string, lang: Lang): ServiceCard {
  return {
    slug: row.slug,
    categorySlug,
    name: pick(row, 'name', lang),
    short: pick(row, 'short', lang),
    // Admin upload first, then the built-in service photo; null means category art.
    imageUrl: row.image_url || servicePhoto(row.slug),
    hasDetailPage: row.has_detail_page,
    featured: row.featured,
    partsInStock: row.parts_in_stock,
    waMessage: pick(row, 'wa_message', lang).trim() || null,
    priceFrom: startingPrice(row.slug),
  }
}

export function toServiceDetail(row: ServiceRow, categorySlug: string, lang: Lang): ServiceDetail {
  return {
    ...toServiceCard(row, categorySlug, lang),
    body: paragraphs(pick(row, 'body', lang)),
    includes: pickList(row, 'includes', lang),
    excludes: pickList(row, 'excludes', lang),
    options: pickList(row, 'options', lang),
    parts: pickList(row, 'parts', lang),
    faq: faqs(row.faq, lang),
    updatedAt: row.updated_at,
  }
}

/** Name of a live service by slug, in the page language (null if it is not on the site). */
function serviceName(content: SiteContent, slug: string, lang: Lang): string | null {
  const row = content.services.find((s) => s.slug === slug)
  return row ? pick(row, 'name', lang) : null
}

/** Active services of one category, in admin order. */
function servicesOf(content: SiteContent, category: CategoryRow) {
  return content.services.filter((s) => s.category_id === category.id)
}

/* ---------------------- gallery & reviews ----------------------- */

function areaName(content: SiteContent, district: string | null, lang: Lang): string | null {
  if (!district) return null
  const area = content.settings.service_areas.find((a) => a.key === district)
  return area ? area[lang] : district
}

function toGalleryItems(content: SiteContent, lang: Lang): GalleryItem[] {
  const slugById = new Map(content.categories.map((c) => [c.id, c.slug]))
  return content.gallery.map((g) => ({
    id: g.id,
    categorySlug: g.category_id ? (slugById.get(g.category_id) ?? null) : null,
    district: areaName(content, g.district, lang),
    caption: pick(g, 'caption', lang),
    imageUrl: g.image_url,
    thumbUrl: g.thumb_url,
    beforeImageUrl: g.before_image_url,
    takenOn: g.taken_on,
  }))
}

function toReviews(content: SiteContent, lang: Lang): Review[] {
  return content.reviews.map((r) => ({
    id: r.id,
    name: r.name,
    district: areaName(content, r.district, lang),
    service: r.service_text,
    rating: r.rating,
    body: r.body,
    photoUrl: r.photo_url,
    createdAt: r.created_at,
  }))
}

const GOOGLE_CACHE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

function toGoogleSummary(content: SiteContent): GoogleSummary | null {
  // Google's terms allow keeping Places content for 30 days at most: an older copy is not shown.
  // Without a fresh API copy, show the hand-copied rating and reviews instead.
  const api = content.googleReviews
  const fresh = api && Date.now() - new Date(api.fetched_at).getTime() < GOOGLE_CACHE_MAX_AGE_MS
  const cache = fresh ? api : MANUAL_GOOGLE_REVIEWS
  return {
    rating: cache.payload.rating ?? null,
    count: cache.payload.userRatingCount ?? null,
    reviews: cache.payload.reviews ?? [],
    fetchedAt: cache.fetched_at,
  }
}

/* --------------------------- page data -------------------------- */

export const layoutData = (c: SiteContent, lang: Lang) => ({ site: toSite(c, lang) })

export const homeData = (c: SiteContent, lang: Lang) => ({
  categories: c.categories.map((row) => ({ ...toCategorySummary(row, lang), serviceCount: servicesOf(c, row).length })),
  faq: faqs(c.settings.home_faq, lang),
  gallery: toGalleryItems(c, lang).slice(0, 6),
  reviews: toReviews(c, lang).slice(0, 12),
  google: toGoogleSummary(c),
})

export const servicesHubData = (c: SiteContent, lang: Lang) => ({
  categories: c.categories.map((row) => ({
    ...toCategorySummary(row, lang),
    services: servicesOf(c, row).map((s) => toServiceCard(s, row.slug, lang)),
  })),
})

export function categoryData(c: SiteContent, lang: Lang, slug: string | undefined) {
  const row = c.categories.find((x) => x.slug === slug)
  if (!row) return null
  return {
    category: toCategory(row, lang),
    services: servicesOf(c, row).map((s) => toServiceCard(s, row.slug, lang)),
    prices: priceRows(
      servicesOf(c, row).map((s) => s.slug),
      (slug) => serviceName(c, slug, lang),
    ),
    guarantee: GUARANTEE ? GUARANTEE[lang] : null,
    others: c.categories
      .filter((x) => x.id !== row.id)
      .map((x) => ({ slug: x.slug, name: pick(x, 'name', lang), icon: x.icon, imageUrl: x.image_url })),
  }
}

export function serviceData(c: SiteContent, lang: Lang, categorySlug: string | undefined, slug: string | undefined) {
  const category = c.categories.find((x) => x.slug === categorySlug)
  if (!category) return null
  const siblings = servicesOf(c, category)
  const row = siblings.find((s) => s.slug === slug && s.has_detail_page)
  if (!row) return null
  const related = siblings.filter((s) => s.id !== row.id)
  return {
    category: toCategorySummary(category, lang),
    faq: faqs(category.faq, lang),
    service: toServiceDetail(row, category.slug, lang),
    // Other detail pages first, then the rest, so "related" links lead somewhere useful.
    related: [...related.filter((s) => s.has_detail_page), ...related.filter((s) => !s.has_detail_page)]
      .slice(0, 6)
      .map((s) => toServiceCard(s, category.slug, lang)),
  }
}

/* ---------------------------- areas ----------------------------- */

type Point = { lat?: number | null; lng?: number | null }

/** Straight-line distance in km, or null when a point has no coordinates. */
function distanceKm(a: Point, b: Point): number | null {
  if (typeof a.lat !== 'number' || typeof a.lng !== 'number' || typeof b.lat !== 'number' || typeof b.lng !== 'number') return null
  const rad = (d: number) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 6371 * 2 * Math.asin(Math.sqrt(h))
}

/** District landing page: "plumber and electrician in <district>". */
export function areaData(c: SiteContent, lang: Lang, key: string | undefined) {
  const s = c.settings
  const area = s.service_areas.find((a) => a.key === key)
  if (!area) return null
  const shop = { lat: s.shop_lat, lng: s.shop_lng }
  const km = distanceKm(shop, area)
  const nearby = s.service_areas
    .filter((a) => a.key !== area.key)
    .map((a) => ({ key: a.key, name: a[lang], km: distanceKm(area, a) ?? Number.POSITIVE_INFINITY }))
    .sort((x, y) => x.km - y.km)
    .slice(0, 5)
    .map(({ key: k, name }) => ({ key: k, name }))
  return {
    area: { key: area.key, name: area[lang] },
    // Rounded to 0.5 km: honest about "roughly", and stable between builds.
    km: km === null ? null : Math.round(km * 2) / 2,
    nearby,
    categories: c.categories.map((row) => ({
      ...toCategory(row, lang),
      services: servicesOf(c, row)
        .filter((sv) => sv.has_detail_page)
        .slice(0, 4)
        .map((sv) => toServiceCard(sv, row.slug, lang)),
    })),
    reviews: toReviews({ ...c, reviews: c.reviews.filter((r) => r.district === area.key) }, lang).slice(0, 6),
    // "Our Work" photos the owner tagged with this district in the admin panel (none yet = hidden).
    gallery: toGalleryItems({ ...c, gallery: c.gallery.filter((g) => g.district === area.key) }, lang).slice(0, 6),
    galleryCategories: c.categories.map((row) => ({ slug: row.slug, name: pick(row, 'name', lang) })),
  }
}

export const productsData = (c: SiteContent, lang: Lang) => ({
  categories: c.productCategories.map((pc) => ({
    slug: pc.slug,
    name: pick(pc, 'name', lang),
    products: c.products
      .filter((p) => p.category_id === pc.id)
      .map((p): Product => ({ id: p.id, name: pick(p, 'name', lang), spec: pick(p, 'spec', lang), imageUrl: p.image_url })),
  })),
})

export const ourWorkData = (c: SiteContent, lang: Lang) => ({
  categories: c.categories.map((row) => ({ slug: row.slug, name: pick(row, 'name', lang) })),
  items: toGalleryItems(c, lang),
})

/** Category + service names, for the service select in the review and visit-request forms. */
const serviceOptions = (c: SiteContent, lang: Lang) =>
  c.categories.map((row) => ({
    category: pick(row, 'name', lang),
    services: servicesOf(c, row).map((s) => pick(s, 'name', lang)),
  }))

export const reviewsData = (c: SiteContent, lang: Lang) => ({
  reviews: toReviews(c, lang),
  google: toGoogleSummary(c),
  serviceOptions: serviceOptions(c, lang),
})

export const aboutData = (c: SiteContent, lang: Lang) => ({
  story: c.settings.story[lang],
})

export const contactData = (c: SiteContent, lang: Lang) => ({
  serviceOptions: serviceOptions(c, lang),
})

export type LayoutData = ReturnType<typeof layoutData>
export type HomeData = ReturnType<typeof homeData>
export type ServicesHubData = ReturnType<typeof servicesHubData>
export type CategoryData = NonNullable<ReturnType<typeof categoryData>>
export type ServiceData = NonNullable<ReturnType<typeof serviceData>>
export type AreaData = NonNullable<ReturnType<typeof areaData>>
export type ProductsData = ReturnType<typeof productsData>
export type OurWorkData = ReturnType<typeof ourWorkData>
export type ReviewsData = ReturnType<typeof reviewsData>
export type AboutData = ReturnType<typeof aboutData>
export type ContactData = ReturnType<typeof contactData>

/* ------------------------- ads landing pages ------------------------ */

export function landingData(c: SiteContent, lang: Lang, slug: string | undefined) {
  const page = LANDING_PAGES.find((p) => p.slug === slug)
  if (!page) return null
  const prices = priceRows(page.prices, (slug) => serviceName(c, slug, lang))
  return {
    slug: page.slug,
    category: page.category,
    title: page.title[lang],
    intro: page.intro[lang],
    includes: page.includes[lang],
    prices,
    waMessage: page.waMessage[lang],
    guarantee: GUARANTEE ? GUARANTEE[lang] : null,
    needsConfirmation: !!page.needsConfirmation,
    google: toGoogleSummary(c),
    reviews: toReviews(c, lang).slice(0, 6),
  }
}

export type LandingData = NonNullable<ReturnType<typeof landingData>>
