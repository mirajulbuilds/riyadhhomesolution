import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { SHOW_PRODUCTS } from './src/components/layout/nav'
import type {} from 'vite-react-ssg/node' // adds `ssgOptions` to Vite's config type

/**
 * Chunks only ever loaded on demand (after a user action). vite-react-ssg preloads every
 * dynamic import of a page, so their <link rel="modulepreload"> tags are removed below.
 */
const ON_DEMAND_CHUNKS = ['supabase', 'gsap', 'lenis']

const OUT_DIR = fileURLToPath(new URL('./dist', import.meta.url))

/** '/en/services/plumbing' → { lang: 'en', path: '/services/plumbing' } (same rule as src/i18n/lang.ts). */
function splitLang(route: string): { lang: 'ar' | 'en'; path: string } {
  // Child routes of the Arabic root arrive without a leading slash ('about'); add it, or the
  // sitemap would print 'https://riyadhhomesolution.comabout'.
  const withSlash = route.startsWith('/') ? route : `/${route}`
  const clean = withSlash === '/' ? '/' : withSlash.replace(/\/+$/, '')
  if (clean === '/en' || clean.startsWith('/en/')) return { lang: 'en', path: clean.slice(3) || '/' }
  return { lang: 'ar', path: clean || '/' }
}
const localize = (path: string, lang: 'ar' | 'en') => (lang === 'ar' ? path : path === '/' ? '/en' : `/en${path}`)

/**
 * sitemap.xml: every prerendered page in both languages, each with its hreflang alternates
 * (ar-SA, en, x-default → Arabic). 404 pages are left out; the admin panel is never prerendered
 * here, so it cannot appear.
 */
function sitemapXml(routes: string[], siteUrl: string): string {
  const paths = [...new Set(routes.map((r) => splitLang(r).path).filter((p) => p !== '/404' && !p.startsWith('/lp/') && (SHOW_PRODUCTS || p !== '/products')))].sort()
  const today = new Date().toISOString().slice(0, 10)
  const abs = (path: string, lang: 'ar' | 'en') => `${siteUrl}${localize(path, lang)}`
  const entries = paths.flatMap((path) =>
    (['ar', 'en'] as const).map(
      (lang) => `  <url>
    <loc>${abs(path, lang)}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar-SA" href="${abs(path, 'ar')}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(path, 'en')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(path, 'ar')}"/>
  </url>`,
    ),
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`
}

/**
 * robots.txt. The admin panel is deliberately NOT listed: its address is secret, and a Disallow
 * line would publish it. It is kept out of search results by its noindex header instead.
 */
const robotsTxt = (siteUrl: string) => `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://riyadhhomesolution.com').replace(/\/+$/, '')
  const rendered: string[] = []

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    build: {
      rollupOptions: {
        output: {
          // supabase-js (~55 KB gzipped) is only needed when a visitor submits a review.
          // GSAP (home page story) and Lenis (desktop smooth scroll) load after the page is idle.
          manualChunks: (id) =>
            id.includes('/node_modules/@supabase/')
              ? 'supabase'
              : id.includes('/node_modules/gsap/')
                ? 'gsap'
                : id.includes('/node_modules/lenis/')
                  ? 'lenis'
                  : undefined,
        },
      },
    },
    ssgOptions: {
      // `/services/plumbing` → dist/services/plumbing.html. Cloudflare serves it at the
      // extension-less URL, which keeps every URL without a trailing slash.
      dirStyle: 'flat',
      // 404 pages are not real routes; render them explicitly. Cloudflare serves the nearest
      // 404.html up the directory tree, so /en/... misses get the English one.
      includedRoutes: (paths) => [...paths, '/404', '/en/404'],
      onPageRendered: (route, html) => {
        rendered.push(route)
        // The head manager inserts <title>/<meta> right after <head>; <meta charset> must come
        // first (within the first 1024 bytes), so move it back to the top.
        const charset = /<meta charset="UTF-8">\s*/i
        let out = html.replace(charset, '').replace('<head>', '<head><meta charset="UTF-8">')
        for (const name of ON_DEMAND_CHUNKS) {
          out = out.replace(new RegExp(`<link[^>]*rel="modulepreload"[^>]*/assets/${name}-[^"]*\\.js"[^>]*>`, 'g'), '')
        }
        // Paint first. The stylesheet moves to the top of <head> (ahead of the font preloads), and
        // the scripts are fetched at low priority: every page is complete HTML that works before
        // they arrive, so on a slow phone the text shows sooner.
        const stylesheet = /<link rel="stylesheet"[^>]*>/.exec(out)?.[0]
        if (stylesheet) out = out.replace(stylesheet, '').replace('<head><meta charset="UTF-8">', `<head><meta charset="UTF-8">${stylesheet}`)
        out = out
          .replace(/<link rel="modulepreload"/g, '<link rel="modulepreload" fetchpriority="low"')
          .replace(/<script type="module"/g, '<script type="module" fetchpriority="low"')
        return out
      },
      // Once every page exists: the sitemap (from the pages actually rendered) and robots.txt.
      onFinished: () => {
        writeFileSync(join(OUT_DIR, 'sitemap.xml'), sitemapXml(rendered, siteUrl))
        writeFileSync(join(OUT_DIR, 'robots.txt'), robotsTxt(siteUrl))
        console.info(`[seo] sitemap.xml (${new Set(rendered.map((r) => splitLang(r).path)).size - 1} pages x 2 languages) and robots.txt written.`)
      },
    },
  }
})
