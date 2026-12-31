import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin, CustomEase, useGSAP)

// One hand for the whole site: 'glide' arrives and settles, 'both' travels between two places.
CustomEase.create('glide', '.16,1,.3,1')
CustomEase.create('both', '.65,0,.2,1')
gsap.defaults({ ease: 'glide', duration: 1.1 })
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText, useGSAP }
export const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* Scrolling: one clock drives both the scroll and every animation, so they never disagree. */
export let lenis = null
export function startScroll() {
  if (lenis || isStill()) return
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000))
}
export function jump(y = 0) {
  if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }) }
  window.scrollTo(0, y)
}
export function glideToEl(el, offset = -96) {
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.3, easing: t => 1 - Math.pow(1 - t, 4) })
  else window.scrollTo(0, el.getBoundingClientRect().top + scrollY + offset)
}

export const glideTop = () => lenis ? lenis.scrollTo(0, { duration: 1.2, easing: t => 1 - Math.pow(1 - t, 4) }) : window.scrollTo(0, 0)

/* Arrivals shared by every page. Only transforms and opacity move. */
function arrivals(root, { desk }) {
  const q = s => gsap.utils.toArray(s, root)
  q('[data-lines]').forEach(el => {
    const now = el.dataset.lines === 'now'
    SplitText.create(el, {
      type: 'lines', mask: 'lines', linesClass: 'ln', autoSplit: true,
      onSplit: s => gsap.from(s.lines, {
        yPercent: 118, duration: now ? 1.35 : 1.15, stagger: .09, delay: now ? .12 : 0,
        scrollTrigger: now ? undefined : { trigger: el, start: 'top 88%', once: true },
        // A line only gets its own layer while it is moving; dozens waiting would slow every scroll.
        onStart: () => gsap.set(s.lines, { willChange: 'transform' }), onComplete: () => gsap.set(s.lines, { willChange: 'auto' }),
      }),
    })
  })
  const rise = q('[data-rise]')
  if (rise.length) {
    gsap.set(rise, { y: 34, opacity: 0 })
    ScrollTrigger.batch(rise, { start: 'top 92%', once: true, onEnter: els => gsap.to(els, { y: 0, opacity: 1, stagger: .07, duration: 1, overwrite: true, clearProps: 'transform,opacity' }) })
  }
  const now = q('[data-now]')
  if (now.length) gsap.from(now, { y: 26, opacity: 0, delay: .5, stagger: .08, clearProps: 'transform,opacity' })
  q('[data-photo]').forEach(el => {
    const st = { trigger: el, start: 'top 92%', once: true }
    gsap.from(el, { opacity: 0, duration: .7, ease: 'power1.out', scrollTrigger: st, clearProps: 'opacity' })
    gsap.from(el.querySelector('.pic-in'), { scale: 1.16, duration: 1.7, scrollTrigger: st, clearProps: 'transform' })
  })
  q('[data-rule]').forEach(el => gsap.from(el, { scaleX: 0, transformOrigin: 'left', duration: 1.4, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }))
  // Depth is for large screens; on phones the browser's own scrolling stays untouched.
  if (desk) q('[data-drift]').forEach(el => {
    const d = +el.dataset.drift || 6
    gsap.fromTo(el, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
}

/* useMotion(ref, ({ q, desk, phone }) => {…}) adds a page's own moments to the shared arrivals. */
export function useMotion(ref, own) {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add({ desk: '(min-width: 1024px)', phone: '(max-width: 1023.98px)', still: '(prefers-reduced-motion: reduce)' }, ctx => {
      const c = ctx.conditions
      if (c.still) return
      const root = ref.current
      const stop = own?.({ ...c, root, q: s => gsap.utils.toArray(s, root), one: s => root.querySelector(s) })
      arrivals(root, c)
      return stop
    })
    return () => mm.revert()
  }, { scope: ref })
}
