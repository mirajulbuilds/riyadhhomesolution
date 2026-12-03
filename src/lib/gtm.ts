/*
 * Google Tag Manager loader. GA4 and Google Ads tags are never hard-coded: they are configured
 * inside the GTM container (TRACKING_SETUP.md), which is loaded from VITE_GTM_ID.
 *
 * Loaded after the page has painted and the browser is idle, so it never competes with the
 * first render. Events pushed before that (track.ts) wait in window.dataLayer; GTM replays them
 * when it starts. No ID (or a malformed one) = no tracking code at all.
 */

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,12}$/

export function gtmId(raw: string | undefined = import.meta.env.VITE_GTM_ID): string | null {
  const id = (raw ?? '').trim().toUpperCase()
  return GTM_ID_PATTERN.test(id) ? id : null
}

let started = false

function start(id: string) {
  if (started) return
  started = true
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

/** Call once in the browser. Starts GTM when the page is idle, or at the first interaction if sooner. */
export function scheduleGtm() {
  const id = gtmId()
  if (!id || typeof window === 'undefined') return
  const go = () => start(id)
  // A tap on WhatsApp / Call must not be lost: start right away on the first interaction.
  for (const type of ['pointerdown', 'keydown'] as const) {
    window.addEventListener(type, go, { once: true, passive: true, capture: true })
  }
  const whenLoaded = () => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 4000 })
    else setTimeout(go, 2500)
  }
  if (document.readyState === 'complete') whenLoaded()
  else window.addEventListener('load', whenLoaded, { once: true })
}
