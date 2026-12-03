import { useLocation } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { hreflangOf, LANGS, localizePath, parsePath } from '@/i18n/lang'
import { absoluteUrl, OG_IMAGE } from '@/lib/site-url'
import { useSite } from './site-context'

interface Props {
  /** Page name; the brand is appended. Ignored when `fullTitle` is set. */
  title?: string
  /** Complete <title>, for pages (like Home) that lead with the brand. */
  fullTitle?: string
  description: string
  /** 404 and similar: no canonical/hreflang, not indexed. */
  noindex?: boolean
}

/** Google shows roughly 60 characters of a title. */
const TITLE_MAX = 60

/** "Page | Brand", or just "Page" when the brand would push it past the limit. */
function withBrand(title: string | undefined, brand: string) {
  if (!title) return brand
  const branded = `${title} | ${brand}`
  return branded.length <= TITLE_MAX ? branded : title
}

const OG_LOCALE = { ar: 'ar_SA', en: 'en_US' } as const

/** Per-page <title>, description, canonical, hreflang alternates and share cards (Open Graph / Twitter). */
export function Seo({ title, fullTitle, description, noindex = false }: Props) {
  const site = useSite()
  const { pathname } = useLocation()
  const { path } = parsePath(pathname)
  const pageTitle = fullTitle ?? withBrand(title, site.brand)

  // Helmet does not accept fragments, so the conditional tags are built as an array.
  const linkTags = noindex
    ? [<meta key="robots" name="robots" content="noindex, follow" />]
    : [
        <link key="canonical" rel="canonical" href={absoluteUrl(pathname)} />,
        ...LANGS.map((lang) => (
          <link key={lang} rel="alternate" hrefLang={hreflangOf(lang)} href={absoluteUrl(localizePath(path, lang))} />
        )),
        <link key="x-default" rel="alternate" hrefLang="x-default" href={absoluteUrl(localizePath(path, 'ar'))} />,
      ]

  const image = absoluteUrl(OG_IMAGE.path)
  const other = site.lang === 'ar' ? 'en' : 'ar'
  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {linkTags}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.brand} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={absoluteUrl(pathname)} />
      <meta property="og:locale" content={OG_LOCALE[site.lang]} />
      <meta property="og:locale:alternate" content={OG_LOCALE[other]} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(OG_IMAGE.width)} />
      <meta property="og:image:height" content={String(OG_IMAGE.height)} />
      <meta property="og:image:alt" content={site.brand} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  )
}
