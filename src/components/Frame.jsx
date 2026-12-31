import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, isStill, lenis, useMotion } from '../lib/motion'
import { Ball, Btn, Go, Icon, Logo } from './ui'
import { useGo } from '../lib/go'
import { NAV } from '../lib/data'

export function Header() {
  const el = useRef(null), btn = useRef(null), [open, setOpen] = useState(false), { pathname } = useLocation()
  useEffect(() => {
    let last = scrollY, tick = false
    const run = () => {
      tick = false
      const y = scrollY, h = el.current
      if (!h) return
      const top = y < 40
      if (top) { h.dataset.solid = false; h.dataset.hide = false }
      else if (y > last + 4) h.dataset.hide = true
      else if (y < last - 4) { h.dataset.solid = true; h.dataset.hide = false }
      if (Math.abs(y - last) > 4) last = y
    }
    const on = () => { if (!tick) { tick = true; requestAnimationFrame(run) } }
    addEventListener('scroll', on, { passive: true }); run()
    return () => removeEventListener('scroll', on)
  }, [pathname])
  const on = to => pathname === to || pathname.startsWith(to + '/')
  return (
    <>
      <header className="head" ref={el} onFocus={() => { el.current.dataset.hide = false }}>
        <div className="head-in">
          <Go to="/" aria-label="Teno, home" className="py-2"><Logo className="h-[26px] w-auto lg:h-7" /></Go>
          <nav aria-label="Main" className="absolute! left-1/2 hidden -translate-x-1/2 gap-6 lg:flex xl:gap-9">
            {NAV.map(([l, to]) => <Go key={to} to={to} className="link t-label whitespace-nowrap py-1" aria-current={on(to) ? 'page' : undefined}>{l}</Go>)}
          </nav>
          <Btn to="/contact" kind="white" className="enq hidden! lg:inline-flex!">Enquire now</Btn>
          <button ref={btn} type="button" className="menu-btn grid size-12 place-items-center rounded-full lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <svg width="20" height="12" aria-hidden="true"><path d="M1 2h18M1 10h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>
      {open && <Menu close={() => { setOpen(false); btn.current?.focus() }} path={pathname} />}
    </>
  )
}

/* The panel and its content slide in opposite directions, so the page seems to be uncovered, not covered. */
function Menu({ close, path }) {
  const box = useRef(null), inner = useRef(null), tl = useRef(null), go = useGo(), leaving = useRef(false)
  useLayoutEffect(() => {
    lenis?.stop()
    const main = document.querySelector('main'); if (main) main.inert = true
    document.documentElement.style.overflow = 'hidden'
    const still = isStill()
    tl.current = gsap.timeline({ defaults: { ease: 'glide' } })
      .fromTo(box.current, { yPercent: -100 }, { yPercent: 0, duration: .85 }, 0)
      .fromTo(inner.current, { yPercent: 82 }, { yPercent: 0, duration: .85 }, 0)
      .from(box.current.querySelectorAll('[data-m]'), { yPercent: 110, duration: .9, stagger: .05 }, .22)
      .from(box.current.querySelectorAll('[data-mf]'), { opacity: 0, y: 18, duration: .7, stagger: .06 }, .5)
      .from(box.current.querySelector('[data-mb]'), { y: -260, duration: .9, ease: 'bounce.out' }, .45)
    if (still) tl.current.progress(1)
    const k = e => {
      if (e.key === 'Escape') shut()
      if (e.key === 'Tab') {
        const f = [...box.current.querySelectorAll('a,button')], a = f[0], z = f.at(-1)
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    addEventListener('keydown', k)
    box.current.querySelector('button').focus({ preventScroll: true })
    return () => { tl.current.kill(); removeEventListener('keydown', k); if (main) main.inert = false; document.documentElement.style.overflow = ''; lenis?.start() }
  }, [])
  const shut = () => {
    if (leaving.current) return
    leaving.current = true; tl.current.kill()
    gsap.timeline({ onComplete: close }).to(box.current, { yPercent: -100, duration: isStill() ? 0 : .5, ease: 'both' }, 0).to(inner.current, { yPercent: 60, duration: isStill() ? 0 : .5, ease: 'both' }, 0)
  }
  const pick = (e, to) => { e.preventDefault(); if (to === path) return shut(); go(to).then(close); }
  return (
    <div ref={box} className="on-blue fixed inset-0 z-70 overflow-hidden bg-royal text-white" role="dialog" aria-modal="true" aria-label="Menu">
      <div ref={inner} className="flex h-full flex-col overflow-y-auto px-6 pb-6 pt-5">
        <div className="flex items-center justify-between"><Logo className="h-[26px] w-auto" />
          <button type="button" className="grid size-12 place-items-center rounded-full bg-white text-ink" aria-label="Close menu" onClick={shut}><Icon n="Add" className="rotate-45" size={28} /></button></div>
        <nav aria-label="Mobile" className="mt-10 flex flex-col">
          {[['Home', '/'], ...NAV].map(([l, to]) => {
            const cur = to === '/' ? path === '/' : path.startsWith(to)
            return <a key={to} href={to} onClick={e => pick(e, to)} aria-current={cur ? 'page' : undefined} className="t-xl flex items-end overflow-hidden py-2"><span data-m="" className="block">{l}</span>{cur && <Ball data-mb="" size={96} className="mb-2 ml-3 w-5" />}</a>
          })}
        </nav>
        <div className="mt-auto pt-10">
          <div className="-mx-6 mb-8 h-1.5 bg-white" data-mf="" />
          <p className="t-lead mb-8" data-mf="">12 Baseline Road<br />Open daily, 6 am to 10 pm</p>
          <div data-mf=""><Btn to="/contact" kind="lime" className="w-full" onClick={e => pick(e, '/contact')}>Enquire now</Btn></div>
        </div>
      </div>
    </div>
  )
}

export function Footer() {
  const ref = useRef(null)
  useMotion(ref, ({ root, q, one }) => {
    const h = () => one('[data-word]').getBoundingClientRect().height
    // The logo assembles: baseline first, letters rise to it, then the ball drops in and settles.
    gsap.timeline({ scrollTrigger: { trigger: one('[data-word]'), start: 'top 86%', once: true } })
      .from(one('[data-bar]'), { scaleX: 0, transformOrigin: '0 50%', duration: 1.2 }, 0)
      .from(q('[data-l]'), { yPercent: 118, duration: 1.2, stagger: .07 }, .15)
      .from(one('[data-dot]'), { y: () => -h() * .9 - 60, duration: 1.25, ease: 'bounce.out' }, .5)
  })
  const col = (t, l) => <div><p className="t-body mb-2 opacity-70">{t}</p>{l.map(([a, to]) => <p key={a}>{to ? <Go to={to} className="link t-body inline-block py-2 lg:py-1.5">{a}</Go> : <span className="t-body inline-block py-1.5">{a}</span>}</p>)}</div>
  return (
    <footer ref={ref} className="card in on-blue bg-navy pb-6 pt-10 text-white lg:pb-10 lg:pt-16">
      <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
        <div><p className="t-m mb-6" data-lines="">Beyond<br />the baseline.</p><Btn to="/contact" kind="lime">Begin your Teno journey</Btn></div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
          {col('Explore', NAV.slice(0, 4))}
          {col('Enquire', [['Membership', '/contact?about=Membership'], ['Private coaching', '/contact?about=Private+coaching'], ['Junior development', '/contact?about=Junior+development'], ['General enquiry', '/contact?about=Something+else']])}
          {col('Visit', [['12 Baseline Road'], ['Open daily'], ['6 am to 10 pm']])}
        </div>
      </div>
      <div data-word="" className="mt-14 lg:mt-20"><Logo className="block h-auto w-full overflow-hidden pt-px" /></div>
      <p className="t-small mt-12 opacity-80 lg:mt-20">© 2026 Teno Tennis &amp; Performance Club. Concept project with illustrative content.</p>
    </footer>
  )
}
