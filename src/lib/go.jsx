import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { loadAhead, photos, warmPhoto } from './photo'
import { ScrollTrigger, glideTop, isStill, jump } from './motion'

const seen = new Map()
let busy = false
// The hero of the page being entered skips its own reveal when a photo has just travelled into it.
export const arriving = { photo: false }

// "Complete" only means downloaded. Decoding first keeps an empty box from travelling.
const ready = img => img && Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 600))])
const flyer = from => { const s = from?.closest('[data-fly-scope]'); return s?.matches('[data-fly]') ? s : s?.querySelector('[data-fly]') }
// The full-width version of a photo starts loading when it is pointed at or touched, before the tap lands.
const warmed = new Map()
const warm = from => {
  const img = flyer(from)?.querySelector('img')
  const n = img?.dataset.n
  if (!n || warmed.has(n)) return
  warmed.set(n, 1); warmPhoto(n, Math.max(innerWidth, innerHeight * photos[n].w / photos[n].h)).catch(() => warmed.delete(n))
}

// Where the picture itself is drawn on screen, whatever its box, crop and zoom.
const drawn = img => {
  const b = img.getBoundingClientRect(), n = [img.naturalWidth, img.naturalHeight], s = Math.max(b.width / n[0], b.height / n[1]), p = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100)
  return { s, w: n[0], x: b.x + (b.width - n[0] * s) * p[0], y: b.y + (b.height - n[1] * s) * p[1] }
}
/* The new page's photo starts with exactly the crop of the photo that was tapped, then opens out to its own.
   Only one picture is ever visible, so there is no double image on the way. The frame and the picture both move
   in straight lines, and the picture covers the frame at each end, so it covers it all the way between. */
function matchCrop(from, box, land) {
  const inner = land.querySelector('.pic-in'), img = land.querySelector('img'), was = img.style.cssText
  if (!img.naturalWidth || !from?.w) return
  const to = drawn(img), B = land.getBoundingClientRect(), o = inner.getBoundingClientRect(), mix = (a, b, e) => a + (b - a) * e
  // The same photo can load at different sizes, so scale per picture, not per pixel.
  const s0 = from.s * from.w / (to.s * to.w), left = to.x - o.x, top = to.y - o.y, steps = []
  for (let i = 0; i <= 24; i++) {
    const e = i / 24, w = mix(box.width, B.width, e), h = mix(box.height, B.height, e), k = Math.max(w / B.width, h / B.height), f = mix(s0, 1, e) / k
    const x = B.x + B.width / 2 + (mix(from.x - box.x, to.x - B.x, e) - w / 2) / k, y = B.y + B.height / 2 + (mix(from.y - box.y, to.y - B.y, e) - h / 2) / k
    steps.push({ transform: `translate(${x - o.x - f * left}px,${y - o.y - f * top}px) scale(${f})` })
  }
  // Lay out the whole picture, not just the hero's crop, until it has landed.
  Object.assign(img.style, { position: 'absolute', left: left + 'px', top: top + 'px', width: to.w * to.s + 'px', height: img.naturalHeight * to.s + 'px', maxWidth: 'none', objectFit: 'fill', scale: '1' })
  inner.style.transformOrigin = '0 0'
  // Hold the first step until the crossing starts, so the opening frame is already right.
  const run = inner.animate(steps, { duration: 850, easing: 'cubic-bezier(.22,1,.28,1)', fill: 'backwards' })
  run.pause()
  return { play: () => run.play(), end: () => { run.cancel(); img.style.cssText = was; inner.style.transformOrigin = '' } }
}

export function useGo() {
  const navigate = useNavigate()
  return useCallback(async (to, from) => {
    const path = to.split(/[?#]/)[0]
    if (path === location.pathname) { navigate(to, { preventScrollReset: true }); return glideTop() }
    if (!document.startViewTransition || isStill() || busy) return navigate(to)
    busy = true
    const fly = flyer(from)
    if (fly) fly.style.viewTransitionName = 'fly'
    arriving.photo = !!fly
    const pic = fly?.querySelector('img'), was = pic?.naturalWidth ? drawn(pic) : null, box = fly?.getBoundingClientRect()
    let land, play, over = []
    const vt = document.startViewTransition(async () => {
      if (fly) fly.style.viewTransitionName = ''
      await navigate(to, { flushSync: true })
      land = document.querySelector('main [data-land]')
      if (fly && land) land.style.viewTransitionName = 'fly'
      if (fly && land) (over = [...document.querySelectorAll('main [data-over]')]).forEach((e, i) => { e.style.viewTransitionName = 'over-' + i })
      await ready(land?.querySelector('img'))
      if (fly && land) play = matchCrop(was, box, land)
    })
    vt.ready.then(() => play?.play()).catch(() => {})
    try { await vt.finished } catch { /* a newer page change replaced this one */ }
    play?.end()
    if (land) land.style.viewTransitionName = ''
    over.forEach(e => { e.style.viewTransitionName = '' })
    arriving.photo = false
    busy = false
  }, [navigate])
}

export function Go({ to, onClick, onPointerEnter, onFocus, ...rest }) {
  const go = useGo()
  return <Link to={to} {...rest} onPointerEnter={e => { onPointerEnter?.(e); warm(e.currentTarget) }} onFocus={e => { onFocus?.(e); warm(e.currentTarget) }} onClick={e => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault(); go(to, e.currentTarget)
  }} />
}

/* Mounted before the page, so scroll is already in place when the page measures itself. */
export function ScrollPlace() {
  const loc = useLocation(), type = useNavigationType(), key = useRef(loc.key), first = useRef(true)
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    const save = () => seen.set(key.current, scrollY)
    addEventListener('scroll', save, { passive: true })
    return () => removeEventListener('scroll', save)
  }, [])
  useLayoutEffect(() => {
    key.current = loc.key
    if (first.current) { first.current = false; return }
    jump(type === 'POP' ? seen.get(loc.key) || 0 : 0)
    const t = setTimeout(() => ScrollTrigger.refresh(), 900)
    return () => clearTimeout(t)
  }, [loc.pathname])
  useEffect(loadAhead, [loc.pathname])
  return null
}
