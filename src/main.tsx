// Self-hosted fonts. IBM Plex Sans Arabic (Arabic script only) is declared in styles/index.css;
// digits and Latin text on Arabic pages use Manrope — one variable file shared with the
// English pages — to keep the font download small on mobile.
import '@fontsource-variable/manrope/wght.css'
import './styles/index.css'
import './styles/motion.css'

import { ViteReactSSG } from 'vite-react-ssg'
import { scheduleGtm } from './lib/gtm'
import { captureLeadParams } from './lib/lead-source'
import { routes } from './routes'

/**
 * After a publish, a page that was opened before it still points at the previous build's script
 * files, which no longer exist: moving to another page would then fail. Vite reports that as
 * `vite:preloadError`; reloading once fetches the new page. (At most once every 30 seconds, so a
 * real outage can never cause a reload loop.)
 */
function recoverFromStaleBuild() {
  window.addEventListener('vite:preloadError', (event) => {
    const KEY = 'rhs_reloaded_at'
    try {
      const last = Number(window.sessionStorage.getItem(KEY) ?? 0)
      if (Date.now() - last < 30_000) return
      window.sessionStorage.setItem(KEY, String(Date.now()))
    } catch {
      return // storage blocked: do not risk a loop
    }
    event.preventDefault()
    window.location.reload()
  })
}

export const createRoot = ViteReactSSG(
  {
    routes,
    basename: import.meta.env.BASE_URL,
    future: {
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_skipActionErrorRevalidation: true,
    },
  },
  ({ isClient }) => {
    // Runs before hydration, so the first WhatsApp link a visitor taps already carries the ad tag.
    if (isClient) {
      captureLeadParams()
      scheduleGtm()
      recoverFromStaleBuild()
    }
  },
)
