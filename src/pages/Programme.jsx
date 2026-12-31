import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { gsap, useMotion } from '../lib/motion'
import { arriving } from '../lib/go'
import { Ball, Br, Btn, Crumbs, Head, Icon, Pic } from '../components/ui'
import { COACHES, PROGRAMMES } from '../lib/data'
import { useTitle } from '../lib/title'
import NotFound from './NotFound'

export default function Programme() {
  const { slug } = useParams(), p = PROGRAMMES.find(x => x.slug === slug)
  return p ? <Page p={p} key={slug} /> : <NotFound />
}
function Page({ p }) {
  useTitle(p.name)
  const c = COACHES.find(x => x.slug === p.coach), jr = p.slug === 'junior-performance'
  const ask = `/contact?about=${encodeURIComponent(p.topic)}&programme=${p.slug}`, askL = jr ? 'Enquire about a place' : 'Enquire now'
  const r = useRef(null); useMotion(r)
  return (
    <>
      <Hero p={p} ask={ask} askL={askL} />
      <section ref={r} className="wrap space grid gap-7 lg:grid-cols-[740fr_520fr] lg:gap-24">
        <h2 className="t-l" data-lines="">{p.fit[0]}</h2>
        <div><p className="t-lead text-slate" data-rise="">{p.fit[1]}</p><ul className="mt-7 flex flex-col gap-6">{p.fit[2].map(t => <li key={t} data-rise="" className="t-lead flex gap-3.5"><Icon n="TickCircle" className="mt-0.5 flex-none text-royal" />{t}</li>)}</ul></div>
      </section>
      <Weeks p={p} />
      <Aims p={p} jr={jr} />
      <Week p={p} jr={jr} />
      <CoachBit p={p} c={c} />
      {p.quote && <Quote />}
      <Call p={p} ask={ask} askL={askL} />
    </>
  )
}
function Hero({ p, ask, askL }) {
  const r = useRef(null), fly = useRef(arriving.photo).current
  useMotion(r, ({ one }) => {
    if (!fly) gsap.from(one('[data-bg]'), { scale: 1.12, duration: 2.2 })
    gsap.from(one('[data-tint]'), { opacity: 0, duration: 1.1, delay: fly ? .35 : 0, ease: 'power1.out' })
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true } }).to(one('[data-deep]'), { yPercent: 8 }, 0).to(one('h1'), { yPercent: 18 }, 0)
  })
  return (
    <div ref={r} className="contents">
      <section className="card on-blue h-[620px] bg-navy text-white lg:h-[calc(100svh-32px)] lg:max-h-[1000px] lg:min-h-[640px]">
        <div data-deep="" className="absolute inset-0 -z-10"><div data-bg="" className={`absolute inset-0 ${p.side ? 'bg-[#1a4fc4]' : ''}`}><Pic n={p.photo} pos={p.hero} pm={p.heroM} reveal={false} eager data-land="" alt="" className={`flat h-full ${p.side === 'low' ? 'absolute! right-0 bottom-0 max-lg:left-0 max-lg:h-[56%]! lg:w-[55%]' : p.side ? 'absolute! right-0 bottom-0 max-md:left-0 max-md:h-[56%]! md:w-[46%] lg:w-[55%]' : ''}`} /></div>
          <div data-tint="" data-over="" className="absolute inset-0">{p.side && <div className={`absolute inset-0 hidden bg-linear-to-r from-[#1a4fc4] from-54% via-[#1a4fc4]/50 via-62% to-[#1a4fc4]/0 to-74% ${p.side === 'low' ? 'lg:block' : 'md:block'} lg:from-45% lg:via-54% lg:to-66%`} />}{p.side && <div className={`absolute inset-0 bg-linear-to-b from-[#1a4fc4] from-44% to-[#1a4fc4]/0 to-58% ${p.side === 'low' ? 'lg:bg-none' : 'md:bg-none'}`}><div className="absolute inset-x-0 top-0 hidden h-36 bg-linear-to-b from-navy/45 to-transparent md:block" /></div>}<div className={`absolute inset-0 ${p.side ? 'hidden' : ''} bg-linear-to-b from-royal/85 via-royal/25 to-navy/50 lg:bg-linear-to-br lg:from-royal/90 lg:via-royal/30 lg:to-transparent`} /><div className="shade h-1/3" /></div></div>
        <div data-over="" className="in pt-[88px] lg:pt-[124px]"><Crumbs to="/programmes" a="Programmes" b={p.name} />
          <h1 className="t-hero mt-3 max-lg:text-[clamp(44px,13.6vw,96px)]! lg:text-[min(11.4vw,18svh,180px)]!" data-lines="now"><Br t={p.name.replace(' ', '\n')} on="md:block" /></h1>
          <p className="t-lead mt-5 max-w-[19em] lg:mt-9" data-now="">{p.intro}</p></div>
        <div data-over="" className="absolute inset-x-10 bottom-10 hidden items-center justify-between rounded-[24px] bg-white py-5 pl-8 pr-4 text-ink lg:flex" data-now="">{p.facts.map(([a, b]) => <div key={b}><p className="t-s">{a}</p><p className="t-small text-slate">{b}</p></div>)}<Btn to={ask} kind="lime">{askL}</Btn></div>
      </section>
      <div className="wrap grid grid-cols-2 gap-2 pt-2 lg:hidden">{p.facts.map(([a, b]) => <div key={b} className="rounded-[18px] bg-ice p-4" data-rise=""><p className="t-s">{a}</p><p className="t-small text-slate">{b}</p></div>)}<Btn to={ask} kind="lime" className="col-span-2 mt-2">{askL}</Btn></div>
    </div>
  )
}
/* Four bounces, each higher. Drawn by scrolling, with the ball on the end of the line. */
function Weeks({ p }) {
  const r = useRef(null)
  useMotion(r, ({ one, q, desk }) => {
    const svg = one(desk ? '[data-wide]' : '[data-tall]'), path = svg.querySelector('[data-p]'), b = svg.querySelector('[data-b]'), steps = q('[data-step]')
    const cut = desk ? [0, .165, .4, .745] : [0, .22, .46, .74]
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: svg, start: desk ? 'top 70%' : 'top 62%', end: desk ? 'bottom 62%' : 'bottom 55%', scrub: .5 } })
    tl.from(path, { drawSVG: '0%', duration: 1 }, 0).to(b, { motionPath: { path, align: path, alignOrigin: [.5, .5] }, rotation: 900, duration: 1 }, 0)
    svg.querySelectorAll('[data-hit]').forEach((h, i) => tl.from(h, { scaleX: desk ? 0 : 1, scaleY: desk ? 1 : 0, transformOrigin: '50% 50%', duration: .05 }, cut[i]))
    steps.forEach((s, i) => gsap.from(s.children, { y: 24, opacity: 0, stagger: .06, scrollTrigger: desk ? { trigger: svg, start: `top ${66 - i * 12}%`, once: true } : { trigger: s, start: 'top 78%', once: true } }))
  })
  const L = ['Weeks 1 to 3', 'Weeks 4 to 6', 'Weeks 7 to 9', 'Weeks 10 to 12']
  return (
    <section ref={r} className="card bg-ice pb-10 pt-10 lg:pb-14 lg:pt-12">
      <h2 className="t-l in relative z-10" data-lines="">Twelve weeks.<br />Every bounce goes higher.</h2>
      <svg data-wide="" viewBox="0 170 1408 498" className="-mt-20 block w-full max-lg:hidden" aria-hidden="true"><path d="M0 661H1408" stroke="#fff" strokeWidth="10" />{[62, 341, 665, 1011].map(x => <rect data-hit="" key={x} x={x - 13} y="648" width="26" height="8" rx="4" fill="#071b35" opacity=".3" />)}<path data-p="" d="M62 632Q201 341 341 632Q503 211 665 632Q838 59 1011 632Q1100 290 1261 240" fill="none" stroke="#1457d9" strokeWidth="2.6" /><image data-b="" href="/img/ball-240.webp" width="60" height="60" /></svg>
      <div className="relative max-lg:mt-8">
        <svg data-tall="" viewBox="0 0 120 640" width="120" height="640" className="absolute left-5 top-0 lg:hidden" aria-hidden="true"><path d="M3 0V640" stroke="#fff" strokeWidth="6" />{[14, 174, 334, 494].map(y => <rect data-hit="" key={y} x="4" y={y - 10} width="6" height="20" rx="3" fill="#071b35" />)}<path data-p="" d="M20 14Q62 94 20 174Q96 254 20 334Q136 414 20 494Q92 520 96 610" fill="none" stroke="#1457d9" strokeWidth="2.4" /><image data-b="" href="/img/ball-96.webp" width="30" height="30" /></svg>
        <ol className="lg:grid lg:grid-cols-[328fr_324fr_346fr_410fr] lg:pt-9">{p.weeks.map(([a, b], i) => <li key={a} data-step="" className="max-lg:ml-[148px] max-lg:h-40 max-lg:pr-5 lg:pl-12 lg:nth-[n+2]:pl-0"><p className="t-small text-slate">{L[i]}</p><p className="t-m">{a}</p><p className="t-body mt-1 max-w-[16em]">{b}</p></li>)}</ol>
      </div>
    </section>
  )
}
function Aims({ p, jr }) {
  const r = useRef(null); useMotion(r)
  return <section ref={r} className="wrap space"><Head title={'What we train,\nand what you will see.'} text={p.aims[0]} /><dl className="mt-10 lg:mt-14">{p.aims[1].map(([a, b]) => <div key={a} className="relative grid gap-2 py-6 lg:grid-cols-[760fr_600fr] lg:items-center lg:py-9"><span data-rule="" className="absolute inset-x-0 top-0 h-px bg-mist" /><dt className="t-m" data-rise="">{a}</dt><dd className="t-lead max-w-[23em] text-slate" data-rise="">{b}</dd></div>)}</dl></section>
}
function Week({ p, jr }) {
  const r = useRef(null)
  useMotion(r, ({ q, desk }) => { gsap.from(q('[data-day]'), { [desk ? 'y' : 'x']: desk ? 90 : -40, opacity: 0, stagger: .07, duration: 1.1, clearProps: 'transform,opacity', scrollTrigger: { trigger: r.current, start: 'top 62%', once: true } }) })
  const k = ['bg-white/10 lg:flex-[.56]', 'bg-white text-ink lg:flex-1', 'bg-royal lg:flex-1']
  return (
    <section ref={r} className="card in bg-navy pb-6 pt-10 text-white lg:pb-14 lg:pt-14"><h2 className="t-l" data-lines="">{jr ? 'A week in term time.' : 'A typical week.'}</h2>
      <ol className="mt-8 flex flex-col gap-2 lg:mt-16 lg:flex-row lg:gap-3">{p.week.map(([d, t, s, kind]) => <li key={d} data-day="" className={`flex gap-4 rounded-[18px] px-5 lg:h-[280px] lg:flex-col lg:justify-between lg:rounded-[22px] lg:p-[22px] ${kind ? 'py-4' : 'py-3'} ${k[kind]}`}><p className="t-xs w-14">{d}</p><div><p className={kind ? 't-xs' : 't-small opacity-80 max-lg:pt-1'}>{t}</p><p className="t-small opacity-90">{s}</p></div></li>)}</ol>
    </section>
  )
}
function CoachBit({ p, c }) {
  const r = useRef(null); useMotion(r)
  const at = { marco: [[.45, .3, 1.05], [.47, .4, 1.1]], elena: [[.88, .06, 1.3], [.78, 0, 1.4]], idris: [[.72, 0, 1.1], [.51, 0, 1.15]] }[c.photo]
  return (
    <section ref={r} data-fly-scope="" className="wrap space grid items-center gap-8 lg:grid-cols-[760fr_520fr] lg:gap-20"><Pic n={c.photo} pos={at[0]} pm={at[1]} drift={4} data-fly="" alt={c.name} sizes="(min-width:1024px) 54vw, 94vw" className="h-[400px] lg:h-[clamp(480px,45vw,640px)]" />
      <div><h2 className="t-l" data-lines="">{p.say[0]}</h2><p className="t-lead mb-7 mt-5 max-w-[24em] text-slate" data-rise="">{p.say[1]}</p><div data-rise=""><Btn to={'/coaches/' + c.slug}>{`Read ${c.first}'s profile`}</Btn></div></div></section>
  )
}
function Quote() {
  const r = useRef(null); useMotion(r)
  return (
    <section ref={r} className="card in on-blue flex min-h-[700px] flex-col justify-between bg-navy pb-8 pt-10 text-white lg:min-h-[700px] lg:pb-12 lg:pt-14">
      <Pic n="girl" drift={4} alt="A young player on court" sizes="(min-width:1024px) 75vw, 100vw" className="flat absolute! inset-x-0 bottom-0 -z-10 h-3/5 lg:left-auto lg:h-full lg:w-3/4" /><div className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-b from-navy via-transparent to-navy/70 lg:left-auto lg:h-full lg:w-3/4 lg:bg-linear-to-r lg:from-navy lg:via-navy/45 lg:to-transparent" />
      <blockquote className="t-l lg:max-w-[12.5em] lg:text-[clamp(56px,5.6vw,88px)]!" data-lines="">“My daughter used to dread her second serve. Now she asks for the ball at deuce.”</blockquote><div data-rise=""><p className="t-xs">Nadia Osei</p><p className="t-body opacity-90">Parent, Junior Performance</p></div>
    </section>
  )
}
function Call({ p, ask, askL }) {
  const r = useRef(null)
  useMotion(r, ({ one, desk }) => {
    const st = { trigger: r.current, start: 'top 52%', once: true }
    gsap.from(one('[data-b]'), { y: desk ? -440 : -300, duration: 1.6, ease: 'bounce.out', scrollTrigger: st }); gsap.from(one('[data-b]'), { x: desk ? -520 : -200, rotation: -620, duration: 1.9, ease: 'power2.out', scrollTrigger: st })
  })
  return (
    <section ref={r} className="card surface on-blue flex min-h-[520px] flex-col justify-between pt-10 lg:min-h-[640px] lg:pt-12"><h2 className="t-xl in" data-lines=""><Br t={p.call[0]} /></h2>
      <div><div className="relative h-2.5 bg-white"><i className="absolute left-[71%] top-2.5 h-10 w-2.5 bg-white max-lg:hidden" /><Ball data-b="" className="absolute bottom-2 right-[12%] w-[72px] lg:right-[17%] lg:w-[114px]" /></div>
        <div className="in flex flex-col gap-6 pb-5 pt-7 lg:flex-row lg:items-center lg:justify-between lg:pb-12 lg:pt-14"><p className="t-lead max-w-[23em]" data-rise="">{p.call[1]}</p><div data-rise=""><Btn to={ask} kind="lime" className="w-full lg:w-auto">{askL}</Btn></div></div></div>
    </section>
  )
}
