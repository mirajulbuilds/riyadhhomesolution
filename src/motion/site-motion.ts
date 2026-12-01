import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/*
 * Site-wide motion (PROJECT_BRIEF.md §8.3), driven by data attributes so pages stay plain
 * server-rendered HTML:
 *
 *   data-reveal="up | stagger | pop | steps | map"   animates once when it scrolls into view
 *   data-count                                       number counts up when it scrolls into view
 *   data-tilt                                        card leans towards the pointer (desktop)
 *   .btn                                             ripple from the click point
 *
 * States are written to data-rs (never to className or textContent's node), so React's own
 * updates and these never fight. The CSS lives in styles/motion.css.
 */

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Longest reveal (the 4-step line) plus its delays, after which the element is left alone. */
const SETTLE_MS = 3200

function setupReveals(): () => void {
  if (reducedMotion() || !('IntersectionObserver' in window)) return () => {}
  const timers: number[] = []
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        io.unobserve(el)
        el.dataset.rs = 'in'
        timers.push(window.setTimeout(() => (el.dataset.rs = 'done'), SETTLE_MS))
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  )
  const fold = window.innerHeight * 0.9
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    // "pending" can survive a navigation (footer): observe it again with the new observer.
    if (el.dataset.rs === 'in' || el.dataset.rs === 'done') continue
    // Whatever is already on screen stays as it is: no flash after the HTML has painted.
    if (el.getBoundingClientRect().top < fold) {
      el.dataset.rs = 'done'
      continue
    }
    el.dataset.rs = 'pending'
    io.observe(el)
  }
  return () => {
    io.disconnect()
    timers.forEach((t) => window.clearTimeout(t))
  }
}

/** "+10" → counts 0…10, "1999" → counts up to the year; prefix and suffix are kept. */
function setupCounters(): () => void {
  if (reducedMotion() || !('IntersectionObserver' in window)) return () => {}
  const frames = new Set<number>()
  const run = (el: HTMLElement) => {
    const node = el.firstChild
    if (!node || node.nodeType !== Node.TEXT_NODE) return
    const full = node.nodeValue ?? ''
    const match = /\d+/.exec(full)
    if (!match) return
    const target = Number(match[0])
    const [before, after] = [full.slice(0, match.index), full.slice(match.index + match[0].length)]
    const from = target >= 1000 ? target - 26 : 0
    const duration = 1300
    const started = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - started) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      node.nodeValue = `${before}${Math.round(from + (target - from) * eased)}${after}`
      if (p < 1) {
        const id = requestAnimationFrame(tick)
        frames.add(id)
      } else {
        node.nodeValue = full
      }
    }
    frames.add(requestAnimationFrame(tick))
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        io.unobserve(entry.target)
        run(entry.target as HTMLElement)
      }
    },
    { threshold: 0.6 },
  )
  for (const el of document.querySelectorAll<HTMLElement>('[data-count]')) {
    io.observe(el)
  }
  return () => {
    io.disconnect()
    frames.forEach((id) => cancelAnimationFrame(id))
  }
}

const TILT_MAX = 4.5

function setupTilt(): () => void {
  if (reducedMotion() || !finePointer()) return () => {}
  const cards = [...document.querySelectorAll<HTMLElement>('[data-tilt]')]
  const cleanups = cards.map((card) => {
    const move = (e: PointerEvent) => {
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.dataset.tilting = '1'
      card.style.setProperty('--tilt-x', `${(-y * TILT_MAX * 2).toFixed(2)}deg`)
      card.style.setProperty('--tilt-y', `${(x * TILT_MAX * 2).toFixed(2)}deg`)
    }
    const leave = () => {
      delete card.dataset.tilting
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
    }
    card.addEventListener('pointermove', move)
    card.addEventListener('pointerleave', leave)
    return () => {
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerleave', leave)
    }
  })
  return () => cleanups.forEach((fn) => fn())
}

/** Ripple from the click point on every .btn (one delegated listener for the whole site). */
function setupRipple(): () => void {
  if (reducedMotion()) return () => {}
  const onDown = (e: PointerEvent) => {
    const btn = (e.target as Element | null)?.closest<HTMLElement>('.btn')
    if (!btn) return
    const r = btn.getBoundingClientRect()
    let box = btn.querySelector<HTMLElement>(':scope > .ripple-box')
    if (!box) {
      box = document.createElement('span')
      box.className = 'ripple-box'
      box.setAttribute('aria-hidden', 'true')
      btn.appendChild(box)
    }
    const dot = document.createElement('span')
    dot.className = 'ripple-dot'
    dot.style.left = `${e.clientX - r.left}px`
    dot.style.top = `${e.clientY - r.top}px`
    dot.style.setProperty('--ripple-scale', String(Math.ceil((Math.max(r.width, r.height) * 2.2) / 12)))
    dot.addEventListener('animationend', () => dot.remove(), { once: true })
    box.appendChild(dot)
  }
  document.addEventListener('pointerdown', onDown, { passive: true })
  return () => document.removeEventListener('pointerdown', onDown)
}

/** <html data-scrolled> once the page has moved 40px: the header pill turns to frosted glass. */
function setupHeaderState(): () => void {
  if (!('IntersectionObserver' in window)) return () => {}
  const sentinel = document.createElement('div')
  sentinel.setAttribute('aria-hidden', 'true')
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:40px;pointer-events:none'
  document.body.prepend(sentinel)
  const io = new IntersectionObserver(([entry]) => {
    document.documentElement.toggleAttribute('data-scrolled', !entry?.isIntersecting)
  })
  io.observe(sentinel)
  return () => {
    io.disconnect()
    sentinel.remove()
    document.documentElement.removeAttribute('data-scrolled')
  }
}

/* ---------- Lenis smooth scroll: desktop pointer devices only, loaded when the browser is idle ---------- */

type LenisInstance = import('lenis').default
let lenis: LenisInstance | null = null
const lenisListeners = new Set<(instance: LenisInstance | null) => void>()

/** The running Lenis instance (or null), now and whenever it starts or stops. */
export function onLenis(listener: (instance: LenisInstance | null) => void): () => void {
  lenisListeners.add(listener)
  listener(lenis)
  return () => lenisListeners.delete(listener)
}

/** Run when the browser is idle (after first paint); returns a cancel function. */
export function whenIdle(task: () => void): () => void {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(task, { timeout: 2500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(task, 900)
  return () => clearTimeout(id)
}

function setupSmoothScroll(): () => void {
  if (reducedMotion() || !finePointer() || window.innerWidth < 1024) return () => {}
  let cancelled = false
  const cancelIdle = whenIdle(() => {
    import('lenis')
      .then(({ default: Lenis }) => {
        if (cancelled) return
        lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11, wheelMultiplier: 1 })
        lenisListeners.forEach((fn) => fn(lenis))
      })
      .catch(() => {
        // Smooth scrolling is an extra: without the library the page scrolls natively.
      })
  })
  return () => {
    cancelled = true
    cancelIdle()
    lenis?.destroy()
    lenis = null
    lenisListeners.forEach((fn) => fn(null))
  }
}

/** Mount once in the site layout. */
export function useSiteMotion() {
  const { pathname } = useLocation()

  useEffect(() => {
    const cleanups = [setupRipple(), setupHeaderState(), setupSmoothScroll()]
    return () => cleanups.forEach((fn) => fn())
  }, [])

  // Each page: find its reveal / count / tilt elements once its HTML is in place.
  useEffect(() => {
    // Router scroll restoration has just set the position natively; tell Lenis where we are.
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true })
    const cleanups = [setupReveals(), setupCounters(), setupTilt()]
    return () => cleanups.forEach((fn) => fn())
  }, [pathname])
}
