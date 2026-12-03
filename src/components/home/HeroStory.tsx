import { Mouse, RotateCcw } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { onLenis, whenIdle } from '@/motion/site-motion'
import { useStrings } from '../site-context'
import { HeroScene, PIVOT } from './HeroScene'

type Gsap = typeof import('gsap').gsap
type Timeline = ReturnType<Gsap['timeline']>

/** Story beats, in seconds on the master timeline (≈ 8.5 s when it plays by itself). */
const T = {
  walkIn: 0.6,
  setDown: 2.3,
  toLight: 2.85,
  reachLight: 3.35,
  lightFixed: 3.7,
  toVanity: 4.55,
  reachTap: 5.1,
  tapFixed: 5.55,
  reachCamera: 6.2,
  cameraOn: 6.55,
  done: 7.75,
  end: 8.5,
} as const

/** When each caption (and progress dot) takes over. */
const STEP_AT = [0, T.walkIn, T.reachLight - 0.15, T.toVanity, T.reachCamera, T.done]

/* Technician positions, relative to where he ends (see TECH_HOME in HeroScene). */
const X_OFFSTAGE = -480
const X_SET_DOWN = -162.5 // his carrying hand is exactly above the toolbox's place on the floor
const X_LIGHT = -80 // shoulder straight under the faulty light
/** The toolbox while carried: offset from its place on the floor to his hand. */
const CARRY = { dx: 162.5, dy: -26 }

function buildStory(gsap: Gsap, root: HTMLElement): { tl: Timeline; sync: () => void } {
  const part = (name: string) => root.querySelector<SVGGraphicsElement>(`[data-part="${name}"]`)!
  const all = (name: string) => [...root.querySelectorAll<SVGGraphicsElement>(`[data-part="${name}"]`)]
  /** Rotate around a point given in drawing coordinates. */
  const pivot = (el: SVGGraphicsElement, [px, py]: readonly [number, number]) => {
    const box = el.getBBox()
    gsap.set(el, { transformOrigin: `${px - box.x}px ${py - box.y}px` })
  }

  const tech = part('technician')
  const body = part('tech-body')
  const legFront = part('leg-front')
  const legBack = part('leg-back')
  const armFront = part('arm-front')
  const armBack = part('arm-back')
  const armThumb = part('arm-thumb')
  const toolbox = part('toolbox')
  const cones = [part('cone-1'), part('cone-2'), part('cone-3')]
  const glows = all('glow')
  const spark = part('spark')
  const tapHandle = part('tap-handle')
  const check = part('check')
  const camera = part('camera')
  const scan = part('scan')

  pivot(legFront, PIVOT.legFront)
  pivot(legBack, PIVOT.legBack)
  pivot(armFront, PIVOT.armFront)
  pivot(armBack, PIVOT.armBack)
  pivot(tapHandle, PIVOT.tapHandle)
  pivot(camera, PIVOT.camera)
  gsap.set([check, spark, ...glows], { transformOrigin: '50% 50%' })

  // Scene 0, the problem: nobody here yet, no light cones, tap not fixed, camera off.
  gsap.set(tech, { x: X_OFFSTAGE })
  gsap.set(toolbox, { x: X_OFFSTAGE + CARRY.dx, y: CARRY.dy })
  gsap.set(cones, { opacity: 0 })
  gsap.set(check, { scale: 0 })
  gsap.set(scan, { opacity: 0 })
  gsap.set(armThumb, { opacity: 0 })
  gsap.set(armFront, { opacity: 1 })

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })

  /** Walk cycle: legs and arms swing in opposition, the body bobs once per stride. */
  const walk = (at: number, duration: number, toX: number, carrying: boolean) => {
    const strides = Math.max(2, Math.round(duration / 0.27))
    const d = duration / strides
    tl.to(tech, { x: toX, duration, ease: 'sine.inOut' }, at)
    for (let i = 0; i < strides; i++) {
      const dir = i % 2 === 0 ? 1 : -1
      const t = at + i * d
      const last = i === strides - 1
      tl.to(legFront, { rotation: last ? 0 : 22 * dir, duration: d, ease: 'sine.inOut' }, t)
      tl.to(legBack, { rotation: last ? 0 : -22 * dir, duration: d, ease: 'sine.inOut' }, t)
      tl.to(armFront, { rotation: last ? 0 : -18 * dir, duration: d, ease: 'sine.inOut' }, t)
      if (!carrying) tl.to(armBack, { rotation: last ? 0 : 18 * dir, duration: d, ease: 'sine.inOut' }, t)
      tl.to(body, { y: -3.5, duration: d / 2, ease: 'sine.out' }, t)
      tl.to(body, { y: 0, duration: d / 2, ease: 'sine.in' }, t + d / 2)
    }
  }
  const reach = (at: number, angle: number) => tl.to(armFront, { rotation: angle, duration: 0.34, ease: 'back.out(1.4)' }, at)
  const lower = (at: number) => tl.to(armFront, { rotation: 0, duration: 0.28, ease: 'power2.inOut' }, at)

  // 1. He walks in carrying the toolbox and sets it down.
  walk(T.walkIn, T.setDown - T.walkIn, X_SET_DOWN, true)
  tl.to(toolbox, { x: 0, duration: T.setDown - T.walkIn, ease: 'sine.inOut' }, T.walkIn)
  tl.to(body, { y: 9, duration: 0.2, ease: 'power2.in' }, T.setDown)
  tl.to(toolbox, { y: 0, duration: 0.2, ease: 'power2.in' }, T.setDown)
  tl.to(body, { y: 0, duration: 0.26 }, T.setDown + 0.22)

  // 2. Electrical: under the faulty light, he reaches up; it stops flickering and every cone glows.
  walk(T.toLight, T.reachLight - T.toLight, X_LIGHT, false)
  reach(T.reachLight, -176)
  tl.fromTo(spark, { opacity: 0, scale: 0.3, rotation: 0 }, { opacity: 1, scale: 1.5, rotation: 60, duration: 0.14 }, T.lightFixed)
  tl.to(spark, { opacity: 0, scale: 0.6, duration: 0.3, ease: 'power1.in' }, T.lightFixed + 0.14)
  tl.to(cones, { opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power1.out' }, T.lightFixed + 0.05)
  tl.fromTo(glows, { scale: 1 }, { scale: 1.35, duration: 0.2, stagger: 0.1, yoyo: true, repeat: 1, ease: 'sine.inOut' }, T.lightFixed + 0.05)
  lower(T.lightFixed + 0.5)

  // 3. Plumbing: at the vanity he turns the handle; the drip stops and the check pops.
  walk(T.toVanity, T.reachTap - T.toVanity, 0, false)
  reach(T.reachTap, -112)
  tl.to(tapHandle, { rotation: -38, duration: 0.3, ease: 'power2.inOut' }, T.tapFixed - 0.15)
  tl.to(check, { scale: 1, duration: 0.4, ease: 'back.out(2.4)' }, T.tapFixed + 0.15)
  lower(T.tapFixed + 0.35)

  // 4. CCTV: he points at the camera; the LED turns red, the camera pans, the beam sweeps.
  reach(T.reachCamera, -141)
  tl.to(scan, { opacity: 1, duration: 0.3 }, T.cameraOn)
  tl.to(camera, { rotation: 9, duration: 0.4, ease: 'sine.inOut' }, T.cameraOn)
  tl.to(camera, { rotation: -7, duration: 0.5, ease: 'sine.inOut' }, T.cameraOn + 0.4)
  tl.to(camera, { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, T.cameraOn + 0.9)
  lower(T.cameraOn + 0.85)

  // 5. Done: thumbs-up and a small hop.
  tl.to(armFront, { opacity: 0, duration: 0.01 }, T.done)
  tl.to(armThumb, { opacity: 1, duration: 0.01 }, T.done)
  tl.to(body, { y: -10, duration: 0.16, ease: 'power2.out' }, T.done)
  tl.to(body, { y: 0, duration: 0.42, ease: 'bounce.out' }, T.done + 0.16)
  tl.to({}, { duration: 0.01 }, T.end)

  // Captions, dots and the CSS switches follow the playhead, so scrubbing backwards undoes them.
  let step = -1
  let flags = ''
  const sync = () => {
    const time = tl.time()
    let now = 0
    for (let i = 0; i < STEP_AT.length; i++) if (time >= STEP_AT[i]!) now = i
    if (now !== step) root.dataset.step = String((step = now))
    const next = `${time >= T.lightFixed ? 1 : 0}${time >= T.tapFixed ? 1 : 0}${time >= T.cameraOn ? 1 : 0}`
    if (next !== flags) {
      flags = next
      root.dataset.light = next[0] === '1' ? 'fixed' : 'broken'
      root.dataset.tap = next[1] === '1' ? 'fixed' : 'drip'
      root.dataset.cam = next[2] === '1' ? 'on' : 'off'
    }
  }
  tl.eventCallback('onUpdate', sync)
  sync()
  return { tl, sync }
}

/** The finished room, as the HTML shipped it. */
function resetScene(root: HTMLElement) {
  delete root.dataset.story
  delete root.dataset.ended
  root.dataset.step = '5'
  root.dataset.light = 'broken'
  root.dataset.tap = 'drip'
  root.dataset.cam = 'off'
}

/**
 * Hero scene + story (brief §8.2).
 *
 * Desktop (≥ 1024px wide, tall enough, page still at the top): the hero stays in place while
 * ~300vh of scroll scrubs the story forwards and backwards. Everything else: the story plays
 * once by itself when the scene is on screen, with a replay button. Reduced motion or no
 * JavaScript: the finished room, no story. GSAP is loaded only here, after the page is idle.
 */
export function HeroStory({ label }: { label: string }) {
  const t = useStrings()
  const root = useRef<HTMLDivElement>(null)
  const timeline = useRef<Timeline | null>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let dispose = () => {}
    let cancelled = false

    const cancelIdle = whenIdle(() => {
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
        .then(([{ gsap }, { ScrollTrigger }]) => {
          if (cancelled) return
          gsap.registerPlugin(ScrollTrigger)
          const pin = el.closest<HTMLElement>('.hero-pin')
          const mm = gsap.matchMedia()

          mm.add({ all: 'all', desktop: '(min-width: 1024px) and (min-height: 680px)' }, (ctx) => {
            const { tl, sync } = buildStory(gsap, el)
            timeline.current = tl
            const cleanups: (() => void)[] = []

            if (ctx.conditions?.desktop && pin && window.scrollY < 80) {
              el.dataset.story = 'scrub'
              pin.dataset.pin = ''
              ScrollTrigger.create({ trigger: pin, start: 'top top', end: 'bottom bottom', scrub: 0.6, animation: tl })
              // ScrollTrigger also moves the playhead silently (when it measures on refresh), so
              // the captions follow the clock here, not only the timeline's own update event.
              gsap.ticker.add(sync)
              cleanups.push(() => gsap.ticker.remove(sync))
              // Lenis moves the page itself; keep ScrollTrigger in step with it.
              cleanups.push(
                onLenis((lenis) => {
                  lenis?.on('scroll', ScrollTrigger.update)
                }),
              )
              ScrollTrigger.refresh()
            } else {
              el.dataset.story = 'auto'
              tl.eventCallback('onComplete', () => {
                el.dataset.ended = ''
              })
              const io = new IntersectionObserver(
                ([entry]) => {
                  if (!entry?.isIntersecting) return
                  io.disconnect()
                  tl.play()
                },
                { threshold: 0.45 },
              )
              io.observe(el)
              cleanups.push(() => io.disconnect())
            }

            return () => {
              cleanups.forEach((fn) => fn())
              timeline.current = null
              if (pin) delete pin.dataset.pin
              resetScene(el)
            }
          })
          dispose = () => mm.revert()
        })
        .catch(() => {
          // The library did not load: leave the finished room in place.
          el.dataset.story = 'static'
          el.dataset.light = 'fixed'
          el.dataset.tap = 'fixed'
          el.dataset.cam = 'on'
        })
    })

    return () => {
      cancelled = true
      cancelIdle()
      dispose()
    }
  }, [])

  const replay = () => {
    const el = root.current
    if (!el || !timeline.current) return
    delete el.dataset.ended
    timeline.current.restart()
  }

  return (
    <div ref={root} className="hero-story" data-step="5" data-light="broken" data-tap="drip" data-cam="off">
      {/* The scene is never mirrored: identical in Arabic and English (only its column moves). */}
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className="overflow-hidden rounded-[26px] bg-[#F6F2EB] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.75)] ring-1 ring-white/15"
      >
        <HeroScene label={label} />
      </div>

      {/* Caption bar: every step's text is in the HTML; the story shows one at a time. */}
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.1)] backdrop-blur-sm sm:gap-4">
        <ol aria-hidden="true" className="flex shrink-0 items-center gap-2">
          {t.story.steps.map((_, i) => (
            <li key={i} data-dot={i} className="story-dot" />
          ))}
        </ol>
        {/* Screen readers get the scene's own description (the SVG label), not six stacked captions. */}
        <div aria-hidden="true" className="grid min-h-10 flex-1 items-center text-sm/snug font-semibold text-white sm:text-[15px]/snug">
          {t.story.steps.map((caption, i) => (
            <p key={caption} data-cap={i} className="story-cap">
              {caption}
            </p>
          ))}
        </div>
        <span aria-hidden="true" className="story-hint shrink-0 items-center gap-1.5 text-xs font-semibold text-white/70">
          <Mouse className="story-hint-wheel size-4" />
          <span className="hidden xl:inline">{t.story.scrollHint}</span>
        </span>
        <button
          type="button"
          onClick={replay}
          className="story-replay size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-[background-color,scale] duration-200 hover:bg-white/20 active:scale-95"
          aria-label={t.story.replay}
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
