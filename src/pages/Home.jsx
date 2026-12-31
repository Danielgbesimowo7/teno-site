import { useEffect, useRef, useState } from 'react'
import { gsap, isStill, useMotion } from '../lib/motion'
import { Ball, Btn, Disc, Go, Head, Icon, Pic, Shot } from '../components/ui'
import { COACHES, MEMBERSHIPS, PROGRAMMES } from '../lib/data'
import { useTitle } from '../lib/title'

export default function Home() {
  useTitle()
  return <><Hero /><Intro /><Court /><Programmes /><Serve /><Coaches /><Belong /><Words /><Final /></>
}

function Hero() {
  const r = useRef(null)
  useMotion(r, ({ one, q, desk }) => {
    const balls = q('[data-toss]').filter(b => b.offsetParent), player = one('[data-player]')
    // The toss: she rises, the ball leaves her hand and hangs at the top as the headline's full stop.
    gsap.timeline()
      .from(one('[data-sky]'), { scale: 1.12, duration: 2.6 }, 0)
      .from(player, { yPercent: 16, duration: 1.9 }, .1)
      .from(player, { opacity: 0, duration: .6, ease: 'power1.out' }, .1)
      .from(balls, { y: () => r.current.offsetHeight * (desk ? .5 : .3), duration: 1.5, ease: 'power3.out' }, .5)
      .from(balls, { rotation: -300, duration: 2.2, ease: 'power2.out' }, .5)
      .from(balls, { opacity: 0, duration: .2 }, .5)
    const st = { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: st })
      .to(one('[data-deep]'), { yPercent: 10 }, 0)
      .to(one('[data-lift]'), { yPercent: desk ? 7 : 4 }, 0)
      .to(q('[data-hang]'), { y: desk ? -110 : -60, rotation: 200 }, 0)
      .to(one('[data-title]'), { yPercent: desk ? 26 : 12 }, 0)
  })
  return (
    <section ref={r} className="card on-blue h-[calc(100svh-16px)] max-h-[1000px] min-h-[620px] bg-electric text-white lg:min-h-[600px]">
      <div className="absolute inset-0 -z-10" data-deep=""><div className="sky absolute inset-x-0 -top-[6%] bottom-0" data-sky="" /></div>
      <h1 className="t-hero in relative z-10 pt-[84px] lg:pt-[104px] lg:text-[min(11.4vw,19.5svh,180px)]!" data-title="" aria-label="Built for the pursuit of excellence.">
        <span className="hidden lg:block" data-lines="now">Built for the pursuit<br />of excellence</span>
        <span className="block lg:hidden" data-lines="now">Built for<br />the pursuit<br />of excellence</span>
        <HangBall />
      </h1>
      <div aria-hidden="true" className="absolute bottom-0 left-0 hidden h-[72%] w-[62%] bg-[radial-gradient(ellipse_at_12%_72%,#0f49c4_0%,#1457d9f0_34%,#1457d900_72%)] lg:block" />
      <div data-lift="" className="absolute inset-0">
        <div data-player="" className="absolute left-[14.5%] top-[39%] w-[min(94%,560px)] sm:left-[46%] sm:top-[37%] sm:w-[48%] lg:left-auto lg:right-[2%] lg:top-[27%] lg:w-[min(37%,560px)]">
          <Shot src="/img/server-1100.avif" srcSet="/img/server-600.avif 600w,/img/server-820.avif 820w,/img/server-1100.avif 1100w,/img/server-1660.avif 1660w" sizes="(min-width:1024px) 37vw, (min-resolution: 2.01dppx) 62vw, 94vw" alt="A player looking up at the ball, racket back, about to serve" width="1660" height="3067" fetchPriority="high" draggable={false} />
          <span data-hang="" className="absolute left-[13.5%] top-[-3%] w-[11%] -translate-x-1/2 lg:hidden"><Ball data-toss="" size={96} className="w-full" /></span>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-[#0a2f8f]/75 to-transparent lg:hidden" />
      <div className="absolute inset-x-5 bottom-5 lg:inset-x-12 lg:bottom-14">
        <p className="t-lead mb-6 hidden max-w-[17em] xl:max-w-[22em] lg:block" data-now="">Teno is a tennis and performance club for competitive players, rising juniors and adults who still want to improve.</p>
        <div className="flex gap-3" data-now=""><Btn to="/programmes" kind="lime" className="w-full lg:w-auto">Explore programmes</Btn><Btn to="/club" kind="glass" arrow={false} className="hidden! lg:inline-flex!">Discover the club</Btn></div>
      </div>
    </section>
  )
}
/* Sits where a full stop would, measured from the words themselves */
function HangBall() {
  return <span aria-hidden="true" className="pointer-events-none absolute inset-x-12 bottom-0 hidden lg:block"><span className="invisible">of excellence</span><span data-hang="" className="absolute bottom-[.2em] ml-[.09em] inline-block w-[.32em]"><Ball data-toss="" className="w-full" /></span></span>
}

function Intro() {
  const r = useRef(null)
  useMotion(r, ({ q }) => {
    gsap.from(q('[data-pill]'), { scale: 0, duration: 1.2, stagger: .18, scrollTrigger: { trigger: r.current, start: 'top 62%', once: true } })
    gsap.from(q('[data-pill] .pic-in'), { scale: 1.7, duration: 1.8, stagger: .18, scrollTrigger: { trigger: r.current, start: 'top 62%', once: true } })
  })
  const pill = (n, pos) => <span data-pill="" className="mx-[.12em] inline-block align-[-.12em]"><Pic n={n} pos={pos} reveal={false} sizes="320px" className="h-[.88em] w-[2.1em] rounded-full!" /></span>
  return (
    <section ref={r} className="wrap space text-left lg:text-center">
      <p className="t-lead mb-14 text-slate lg:hidden" data-rise="">Teno is a tennis and performance club for competitive players, rising juniors and adults who still want to improve.</p>
      <h2 className="t-l mx-auto max-w-[17em] leading-[1.2]!" data-rise="">Good players train {pill('lineball', [.67, .58, 1.7])} until it works. Ours keep going {pill('rackets', [.08, .34, 1.05])} until it works at five all, second serve.</h2>
      <p className="t-lead mx-auto mb-8 mt-8 max-w-[28em] text-slate" data-rise="">We coach the stroke, the legs and the nerve behind it, then put you on court to use all three. That is what we mean by beyond the baseline.</p>
      <div data-rise=""><Btn to="/club">Discover Teno</Btn></div>
    </section>
  )
}

function Court() {
  const r = useRef(null)
  useMotion(r, ({ one, q, desk }) => {
    const ball = one('[data-b]'), st = { trigger: one('[data-court]'), start: 'top 68%', once: true }
    // Dropped over the net, two bounces, then still.
    gsap.timeline({ scrollTrigger: st })
      .from(one('[data-net]'), { [desk ? 'scaleY' : 'scaleX']: 0, duration: 1.1 }, 0)
      .from(ball, { x: desk ? -620 : -150, duration: 1.7, ease: 'power1.out' }, .35)
      .from(ball, { y: desk ? -420 : -300, duration: 1.7, ease: 'bounce.out' }, .35)
      .from(ball, { rotation: -540, duration: 1.7, ease: 'power1.out' }, .35)
      .from(ball, { opacity: 0, duration: .15 }, .35)
    if (desk && matchMedia('(hover:hover)').matches) {
      const x = gsap.quickTo(ball, 'x', { duration: .9, ease: 'glide' }), y = gsap.quickTo(ball, 'y', { duration: .9, ease: 'glide' }), rot = gsap.quickTo(ball, 'rotation', { duration: .9, ease: 'glide' })
      const home = () => { x(0); y(0); rot(0) }
      const over = e => {
        const t = e.target.closest('[data-tile]'); if (!t) return
        const c = one('[data-court]').getBoundingClientRect(), b = t.getBoundingClientRect(), bx = ball.offsetLeft + ball.offsetWidth / 2, by = ball.offsetTop + ball.offsetHeight / 2
        const dx = b.right - c.left - 34 - bx, dy = b.top - c.top + 34 - by
        x(dx); y(dy); rot(dx)
      }
      const c = one('[data-court]'); c.addEventListener('pointerover', over); c.addEventListener('pointerleave', home)
      return () => { c.removeEventListener('pointerover', over); c.removeEventListener('pointerleave', home) }
    }
  })
  const tile = (n, l, pos, cls, sizes, alt) => (
    <div data-tile="" className={`relative overflow-hidden ${cls}`}><Pic n={n} pos={pos} sizes={sizes} alt={alt} drift={7} className="flat absolute! inset-0" /><div className="shade h-28" /><p className="t-s absolute bottom-4 left-4 text-white lg:bottom-6 lg:left-6">{l}</p></div>
  )
  const num = (a, b, cls) => <div data-tile="" className={`flex flex-col justify-between p-4 text-white lg:p-6 ${cls}`}><p className="t-xl">{a}</p><p className="t-body max-w-[13em]">{b}</p></div>
  const bar = (i, t, cls) => <p className={`t-label flex h-14 items-center gap-3 bg-royal px-5 text-white lg:h-20 lg:px-7 ${cls}`}><Icon n={i} />{t}</p>
  return (
    <section ref={r} className="wrap pb-20 lg:pb-32">
      <Head title={'Everything you need,\ninside the lines.'} text="Six hard courts, an indoor hall and a conditioning track, a few steps apart." />
      <div data-court="" className="relative mt-10 lg:mt-16" data-rise="">
        <div className="grid grid-cols-2 gap-[3px] overflow-hidden rounded-[20px] bg-white lg:grid-cols-[23fr_27fr_27fr_23fr] lg:gap-1 lg:rounded-[28px]">
          {bar('Clock', 'Open daily, 6 am to 10 pm', 'col-span-2')}{bar('Moon', 'Every court floodlit for evening play', 'col-span-2 max-lg:hidden')}
          {tile('match', 'Match courts', [.5, 0, 1.15], 'col-span-2 h-[210px] lg:col-span-1 lg:row-span-2 lg:h-auto', '(min-width:1024px) 23vw, 92vw', 'A ball on a blue hard court')}
          {num('6', 'hard courts, two of them under cover', 'h-[190px] bg-royal lg:h-[240px]')}
          {tile('basket', 'Practice courts', [.5, .6, 1], 'h-[190px] max-lg:order-3 lg:h-[240px]', '(min-width:1024px) 27vw, 46vw', 'A basket of balls by the net')}
          {tile('track', 'Conditioning track', [.5, .5, 1], 'max-lg:order-5 max-lg:col-span-2 max-lg:h-[170px] lg:row-span-2', '(min-width:1024px) 23vw, 92vw', 'Lane numbers painted on a blue running track')}
          {tile('indoor', 'Indoor hall', [1, 1, 1.15], 'h-[190px] lg:h-[240px]', '(min-width:1024px) 27vw, 46vw', 'Players inside the covered hall')}
          {num('4 to 1', 'players to each coach, at most, in every group session', 'h-[190px] bg-navy max-lg:order-4 lg:h-[240px]')}
          {bar('Location', '12 Baseline Road', 'col-span-2 max-lg:order-6')}
          <Go to="/club" className="t-label on-blue flex h-20 items-center gap-3 bg-royal px-7 text-white max-lg:hidden lg:col-span-2">See the whole club<span className="btn pointer-events-none h-6! p-0!"><span className="arr"><Icon n="ArrowRight" size={20} /></span></span></Go>
        </div>
        <div data-net="" className="absolute inset-x-0 top-[465px] h-[7px] origin-left bg-white shadow-[0_4px_14px_rgb(7_27_53/.28)] lg:inset-x-auto lg:-inset-y-7 lg:left-1/2 lg:-ml-[5px] lg:h-auto lg:w-2.5 lg:origin-top" />
        <Ball data-b="" size={96} className="absolute left-1/2 top-[457px] -ml-3 w-6 lg:left-[77%] lg:top-[50%] lg:-ml-4 lg:-mt-4 lg:w-8" />
      </div>
      <Btn to="/club" className="mt-8 lg:hidden!">See the whole club</Btn>
    </section>
  )
}

const ARC = ['elite-performance', 'competitive-development', 'junior-performance', 'private-coaching', 'athletic-conditioning'].map(s => PROGRAMMES.find(p => p.slug === s))
const CROP = [[.5, 1, 1.3], [.57, .1, 1.15], [.58, .03, 1.12], [.5, .65, 1.2], [.8, .3, 1]]
function Programmes() {
  const r = useRef(null)
  return (
    <section ref={r} className="space pt-0!">
      <div className="wrap"><Head title={'Find where\nyour game begins.'}><Btn to="/programmes" className="max-lg:hidden!">All programmes</Btn></Head></div>
      <Arc /><Rail />
    </section>
  )
}
/* Desktop: whichever card you point at takes the space, and the ball rides the arc to it. */
function Arc() {
  const r = useRef(null), api = useRef(null)
  useMotion(r, ({ q, one, root, desk }) => {
    if (!desk) return
    const cards = q('[data-c]'), more = q('[data-more]'), small = q('[data-small]'), ball = one('[data-b]'), s = cards.map(() => ({ g: 0 }))
    const st = { at: 2 }; let W = root.offsetWidth, on = 2
    s[2].g = 1
    const G = 20, put = () => {
      const gap = G, big = Math.min(W * .295, 440), sm = (W - big - gap * 4) / 4
      let x = 0
      cards.forEach((c, i) => {
        const g = s[i].g, w = sm + (big - sm) * g, d = Math.abs(i - st.at), top = Math.min(170, 26 * d * d + 38 * d) * (1 - g * .35)
        c.style.transform = `translate3d(${x}px,${top}px,0)`; c.style.width = w + 'px'; c.style.height = 600 - top + 'px'
        c.firstChild.style.transform = `translate3d(${(w - big) / 2}px,0,0)`; c.firstChild.style.width = big + 'px'
        s[i].cx = x + w / 2; s[i].top = top; x += w + gap
      })
      const i = Math.floor(st.at), f = st.at - i, cx = s[i].cx + ((s[i + 1]?.cx ?? s[i].cx) - s[i].cx) * f, t = cx / W
      const top = s[i].top + ((s[i + 1]?.top ?? s[i].top) - s[i].top) * f
      gsap.set(ball, { x: cx, y: Math.min(230 * Math.pow(2 * t - 1, 2), top + 40), rotation: cx * .9 })
    }
    const pick = i => {
      if (i === on) return; on = i
      gsap.to(s, { g: k => k === i ? 1 : 0, duration: .95, overwrite: true })
      gsap.to(st, { at: i, duration: .95, overwrite: true, onUpdate: put })
      more.forEach((m, k) => gsap.to(m, { opacity: k === i ? 1 : 0, y: k === i ? 0 : 16, duration: k === i ? .7 : .2, delay: k === i ? .18 : 0, overwrite: true }))
      small.forEach((m, k) => gsap.to(m, { opacity: k === i ? 0 : 1, duration: .3, overwrite: true }))
    }
    gsap.set(more, { opacity: i => i === 2 ? 1 : 0, y: i => i === 2 ? 0 : 16 }); gsap.set(small, { opacity: i => i === 2 ? 0 : 1 })
    put(); api.current = pick
    const ro = new ResizeObserver(() => { W = root.offsetWidth; put() }); ro.observe(root)
    const tr = { trigger: root, start: 'top 72%', once: true }
    gsap.from(q('[data-w]'), { y: 130, opacity: 0, duration: 1.3, stagger: { each: .09, from: 'center' }, scrollTrigger: tr })
    gsap.from(one('[data-arc]'), { opacity: 0, duration: 1, scrollTrigger: tr })
    gsap.from(one('[data-bw]'), { y: -240, opacity: 0, duration: 1.3, ease: 'bounce.out', scrollTrigger: tr })
    return () => ro.disconnect()
  })
  return (
    <div ref={r} className="relative mx-6 mt-20 h-[690px] max-lg:hidden">
      <svg data-arc="" className="absolute inset-x-0 top-5 h-[230px] w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50 -100 100 100" fill="none" stroke="#1457d9" strokeWidth="2" strokeDasharray="0 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
      <div data-bw="" className="absolute left-0 top-0 z-10"><Ball data-b="" size={96} className="-ml-[22px] w-11" /></div>
      <div className="absolute inset-x-0 bottom-0 h-[600px]">
        {ARC.map((p, i) => (
          <div key={p.slug} data-w="">
            <Go to={'/programmes/' + p.slug} data-c="" data-fly-scope="" onPointerEnter={() => api.current?.(i)} onFocus={() => api.current?.(i)} className="on-blue absolute left-0 top-0 block overflow-hidden rounded-3xl text-white" data-fly="">
              <div className="absolute inset-y-0 left-0"><Pic n={p.photo} pos={CROP[i]} reveal={false} sizes="560px" alt="" className="flat h-full" /></div>
              <div className="shade h-3/5" />
              <p data-small="" className="t-xs absolute bottom-5 left-5 w-36">{p.name}</p>
              <div data-more="" className="absolute bottom-7 left-7 w-[340px]"><p className="t-s">{p.name}</p><p className="t-body mb-5 mt-2">{p.short}</p><span className="btn btn-white">Explore programme<span className="arr"><Icon n="ArrowRight" size={20} /></span></span></div>
            </Go>
          </div>
        ))}
      </div>
    </div>
  )
}
/* Phones: the browser's own scrolling, with the ball keeping place on the baseline. */
function Rail() {
  const rail = useRef(null), ball = useRef(null), line = useRef(null)
  useEffect(() => {
    const el = rail.current; let t = 0
    const run = () => { t = 0; if (!el.clientWidth) return; const p = el.scrollLeft / (el.scrollWidth - el.clientWidth), x = p * (line.current.clientWidth - 24); ball.current.style.transform = `translate3d(${x}px,0,0) rotate(${x * 5}deg)` }
    const on = () => { t ||= requestAnimationFrame(run) }
    const c = el.children[2]; el.scrollLeft = c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2; run()
    el.addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { el.removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return (
    <div className="lg:hidden">
      <div ref={rail} className="-mx-2 mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[13vw] [scrollbar-width:none]">
        {ARC.map((p, i) => (
          <Go key={p.slug} to={'/programmes/' + p.slug} data-fly-scope="" className="on-blue relative block w-[74vw] max-w-[360px] flex-none snap-center text-white">
            <Pic n={p.photo} pos={CROP[i]} reveal={false} sizes="80vw" alt="" data-fly="" className="h-[440px] rounded-3xl!"><div className="shade h-3/5" /></Pic>
            <div className="absolute inset-x-5 bottom-5"><p className="t-m">{p.name}</p><p className="t-body mb-5 mt-2">{p.short}</p><span className="btn btn-white">Explore programme<span className="arr"><Icon n="ArrowRight" size={20} /></span></span></div>
          </Go>
        ))}
      </div>
      <div className="wrap"><div ref={line} className="relative mb-8 mt-6 h-6 border-b-2 border-royal px-3" aria-hidden="true"><div className="flex h-full items-end justify-between">{ARC.map(p => <i key={p.slug} className="h-2 w-0.5 bg-royal" />)}</div><span ref={ball} className="absolute bottom-0 left-0 block w-6"><Ball size={96} className="w-6" /></span></div>
        <Btn to="/programmes">All programmes</Btn></div>
    </div>
  )
}

const DISC = [['Competitive preparation', 'Choosing the toss at break point.', 'M48 298H956L1022 232', 1022, 232], ['Technical excellence', 'Grip, racket path and contact.', 'M48 438H722L735 424', 735, 424], ['Tactical development', 'Reading the returner first.', 'M48 578H803L907 476', 907, 476], ['Physical conditioning', 'Power that starts at the ground.', 'M48 718H731L856 846', 856, 846]]
function Serve() {
  const r = useRef(null)
  useMotion(r, ({ q, one, desk }) => {
    if (!desk) return
    // Each line is drawn by your scroll, from the word to the part of the body it means.
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: r.current, start: 'top 62%', end: 'bottom 88%', scrub: .6 } })
    q('[data-path]').forEach((p, i) => {
      tl.from(p, { drawSVG: '0%', duration: 1 }, i * .6)
        .from(q('[data-txt]')[i], { opacity: 0, y: 22, duration: .5 }, i * .6)
        .from(q('[data-dotp]')[i], { scale: 0, transformOrigin: '50% 50%', duration: .22 }, i * .6 + .92)
    })
    gsap.fromTo(one('[data-zoom]'), { scale: 1.1 }, { scale: 1, ease: 'none', transformOrigin: '50% 40%', scrollTrigger: { trigger: r.current, start: 'top bottom', end: 'top 10%', scrub: true } })
  })
  return (
    <section ref={r} className="card on-blue bg-navy text-white lg:aspect-[1408/940]">
      <div className="absolute inset-y-0 right-0 w-[54%] overflow-hidden max-lg:hidden"><div className="absolute inset-0" data-zoom=""><Shot src="/img/serve-1440.avif" loading="lazy" decoding="async" alt="A player at full stretch, just before contact" className="absolute left-0 top-[-16%] w-full max-w-none" /></div><div className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-navy to-transparent" /></div>
      <svg className="absolute inset-0 h-full w-full max-lg:hidden" viewBox="0 0 1408 940" fill="none" aria-hidden="true">{DISC.map(d => <g key={d[0]}><path data-path="" d={d[2]} stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" /><g data-dotp=""><circle cx={d[3]} cy={d[4]} r="16" fill="#d5f044" fillOpacity=".25" /><circle cx={d[3]} cy={d[4]} r="8" fill="#d5f044" /></g></g>)}</svg>
      <Pic n="serve" pm={[.36, .4, 1.12]} sizes="100vw" alt="A player at full stretch, just before contact" className="flat h-[430px] lg:hidden"><div className="absolute inset-0 bg-linear-to-b from-navy/80 via-transparent to-navy" /></Pic>
      <div className="in absolute top-8 lg:top-[6%]"><h2 className="t-l" data-lines="">One serve,<br />four disciplines.</h2><p className="t-lead mt-4 max-lg:hidden" data-rise="">Every session works on at least one of them.</p></div>
      <ul className="in pb-8 lg:contents">{DISC.map((d, i) => <li key={d[0]} data-txt="" className="border-t border-white/20 py-5 lg:absolute lg:left-12 lg:border-0 lg:py-0" style={{ top: `${(d[2].match(/M48 (\d+)/)[1] / 940) * 100 + 1.7}%` }}><p className="t-s">{d[0]}</p><p className="t-body mt-1 opacity-85">{d[1]}</p></li>)}</ul>
    </section>
  )
}

function Coaches() {
  const r = useRef(null); useMotion(r)
  const pos = [[.5, 0, 1.08], [.59, .04, 1.5], [.47, .41, 1.1]], pm = [[.47, .38, 1.12], [.59, .03, 1.7], [.47, .16, 1.2]]
  return (
    <section ref={r} className="wrap space">
      <Head title={'The people across\nthe net from you.'}><Btn to="/coaches" className="max-lg:hidden!">Meet our coaches</Btn></Head>
      <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-[640fr_340fr_340fr] lg:gap-5">
        {COACHES.map((c, i) => (
          <Go key={c.slug} to={'/coaches/' + c.slug} data-fly-scope="" className={`group relative block ${i ? '' : 'max-lg:col-span-2'}`}>
            <Pic n={c.photo} pos={pos[i]} pm={pm[i]} data-fly="" drift={3} alt={c.name} sizes={i ? '(min-width:1024px) 26vw, 50vw' : '(min-width:1024px) 48vw, 96vw'} className={`${i ? 'h-[260px]' : 'h-[412px]'} lg:h-[clamp(440px,42vw,640px)] [&_img]:transition-[scale] [&_img]:duration-[1.2s] [&_img]:ease-glide lg:group-hover:[&_img]:[scale:calc(var(--z)*1.045)]`}><div className="shade h-36 lg:hidden" /></Pic>
            <div className="max-lg:absolute max-lg:bottom-4 max-lg:left-4 max-lg:text-white lg:mt-5"><p className={i ? 't-s lg:text-2xl' : 't-m lg:text-2xl lg:font-medium'}>{c.name}</p><p className="t-body lg:text-royal">{c.role}</p><p className="t-body mt-1 max-w-[20em] text-slate max-lg:hidden">{c.line}</p></div>
          </Go>
        ))}
      </div>
      <Btn to="/coaches" className="mt-8 lg:hidden!">Meet our coaches</Btn>
    </section>
  )
}

/* One blue panel for the whole list: it slides to the row you point at. */
function Belong() {
  const r = useRef(null), bar = useRef(null), [on, setOn] = useState(0), rows = useRef([])
  useMotion(r)
  const first = useRef(true)
  useEffect(() => {
    const put = d => { const b = rows.current[on]; if (b) gsap.to(bar.current, { y: b.offsetTop, scaleY: b.offsetHeight / 100, duration: d, overwrite: true }) }
    put(first.current || isStill() ? 0 : .7); first.current = false
    const ro = new ResizeObserver(() => put(0)); ro.observe(r.current); return () => ro.disconnect()
  }, [on])
  return (
    <section ref={r} className="card bg-ice px-3 pb-6 pt-10 lg:px-6 lg:pb-10 lg:pt-16">
      <div className="px-2 pb-8 lg:px-6 lg:pb-14"><Head title="Four ways to belong."><Btn to="/membership" className="max-lg:hidden!">Compare memberships</Btn></Head></div>
      <div className="relative flex flex-col gap-2" data-rise="" onPointerLeave={() => setOn(0)}>
        {MEMBERSHIPS.map((m, i) => <div key={m.id} aria-hidden="true" className="absolute inset-x-0 rounded-[18px] bg-white lg:rounded-3xl" ref={el => { if (el && rows.current[i]) { el.style.top = rows.current[i].offsetTop + 'px'; el.style.height = rows.current[i].offsetHeight + 'px' } }} />)}
        <div ref={bar} aria-hidden="true" className="absolute inset-x-0 top-0 h-[100px] origin-top overflow-hidden rounded-[18px] bg-royal lg:rounded-3xl" />
        {MEMBERSHIPS.map((m, i) => (
          <Go key={m.id} to={'/membership?plan=' + m.id} ref={el => { rows.current[i] = el }} onPointerEnter={e => e.pointerType === 'mouse' && setOn(i)} onFocus={() => setOn(i)}
            className={`relative grid grid-cols-[1fr_auto] items-center gap-4 rounded-[18px] p-[18px] transition-colors duration-300 lg:grid-cols-[1.05fr_1.5fr_auto_auto] lg:rounded-3xl lg:px-7 lg:py-7 ${on === i ? 'on-blue text-white' : ''}`}>
            <div><p className="t-s">{m.name}</p><p className="t-small opacity-80 lg:hidden">{m.who}</p></div>
            <div className="max-lg:hidden"><p className="t-label">{m.who}</p><p className="t-body opacity-80">{m.line}</p></div>
            <p className="text-right"><span className="t-body mr-3 opacity-80 max-lg:hidden">From</span><span className="t-s lg:text-3xl">${m.price}</span><span className="t-small max-lg:block opacity-80 lg:ml-3">{m.per}</span></p>
            <Disc className={`transition-colors duration-300 max-lg:hidden! ${on === i ? 'bg-lime text-ink' : 'bg-ice'}`} />
          </Go>
        ))}
      </div>
      <Btn to="/membership" className="mt-5 w-full lg:hidden!">Compare memberships</Btn>
    </section>
  )
}
function Words() {
  const r = useRef(null); useMotion(r)
  return <figure ref={r} className="wrap space"><blockquote className="t-l max-w-[15em]" data-lines="">“My daughter used to dread her second serve. Now she asks for the ball at deuce.”</blockquote><figcaption className="mt-8" data-rise=""><p className="t-label">Nadia Osei</p><p className="t-body text-slate">Parent, Junior Performance</p></figcaption></figure>
}
export function Final() {
  const r = useRef(null)
  useMotion(r, ({ one, desk }) => {
    // The sun moves as you scroll, so the server's shadow lengthens across the court.
    gsap.fromTo(one('[data-shadow]'), { xPercent: -9, yPercent: -10, rotation: -3 }, { xPercent: 3, yPercent: 4, rotation: 1.5, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    const st = { trigger: r.current, start: 'top 55%', once: true }
    gsap.from(one('[data-b]'), { y: desk ? -460 : -300, duration: 1.5, ease: 'bounce.out', scrollTrigger: st })
    gsap.from(one('[data-b]'), { x: desk ? 300 : 120, rotation: 420, duration: 1.7, ease: 'power2.out', scrollTrigger: st })
  })
  return (
    <section ref={r} className="card in surface on-blue flex min-h-[620px] flex-col justify-end pb-5 lg:min-h-[clamp(720px,63vw,960px)] lg:pb-12">
      <Shot data-shadow="" loading="lazy" src="/img/shadow-1700.avif" alt="" className="absolute left-[-60%] top-0 w-[210%] max-w-none lg:left-[21%] lg:w-[80%]" />
      <svg className="absolute right-0 top-0 h-[38%] w-1/2 lg:h-[46%] lg:w-[30%]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 -6L106 104" stroke="#fff" strokeWidth="14" vectorEffect="non-scaling-stroke" /></svg>
      <Ball data-b="" className="absolute right-6 top-[25%] w-11 lg:right-[6%] lg:top-[13%] lg:w-16" />
      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"><h2 className="t-hero max-lg:text-[clamp(46px,13vw,90px)]!" data-lines="">Your next level<br />starts here.</h2>
        <div className="lg:w-72"><p className="t-lead mb-5 max-lg:hidden" data-rise="">Tell us how you play. A coach replies within two days.</p><div data-rise=""><Btn to="/contact" kind="lime" className="w-full lg:w-auto">Begin your Teno journey</Btn></div></div></div>
    </section>
  )
}
