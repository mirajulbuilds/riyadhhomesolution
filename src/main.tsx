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
    }
  },
)
