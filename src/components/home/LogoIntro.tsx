import { useEffect } from 'react'
import { RHS_MARK_BOX, rhsMarkReversed } from '../icons/rhs-mark'

/* The house path is roof + two walls in one path; the intro moves them separately. */
const [roof = '', ...walls] = rhsMarkReversed.house.d.split(/(?=M)/).map((d) => d.trim())
const PAD = 40
const VIEW_BOX = `${RHS_MARK_BOX.x - PAD} ${RHS_MARK_BOX.y - PAD} ${RHS_MARK_BOX.width + PAD * 2} ${RHS_MARK_BOX.height + PAD * 2}`

/**
 * Logo intro (brief §8.1): walls rise, the roof drops in, the wrench spins into place, R and S
 * slide in from the sides, then the navy curtain lifts — 1.2 s in total, CSS only.
 *
 * It is an overlay above the already-rendered page, so it never delays the page's own paint,
 * and it is display:none unless the inline script in index.html put `intro` on <html> (home is
 * the first page of the visit, not an ad click, motion allowed). See styles/motion.css.
 */
export function LogoIntro() {
  useEffect(() => {
    // Once it has played, navigating back to the home page must not play it again.
    const id = window.setTimeout(() => document.documentElement.classList.remove('intro'), 1400)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="logo-intro" aria-hidden="true">
      <svg viewBox={VIEW_BOX} width="260" height="194">
        {walls.map((d) => (
          <path key={d} className="li-walls" d={d} fill={rhsMarkReversed.house.fill} />
        ))}
        <path className="li-roof" d={roof} fill={rhsMarkReversed.house.fill} />
        <path className="li-wrench" d={rhsMarkReversed.wrench.d} fill={rhsMarkReversed.wrench.fill} fillRule="evenodd" />
        <path className="li-r" d={rhsMarkReversed.r.d} fill={rhsMarkReversed.r.fill} />
        <path className="li-s" d={rhsMarkReversed.s.d} fill={rhsMarkReversed.s.fill} />
      </svg>
    </div>
  )
}
