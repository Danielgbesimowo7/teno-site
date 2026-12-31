import { useLayoutEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { gsap, isStill, useMotion } from '../lib/motion'
import { arriving } from '../lib/go'
import { Ball, Br, Btn, Crumbs, Disc, Go, Pic } from '../components/ui'
import { COACHES, PROGRAMMES } from '../lib/data'
import { useTitle } from '../lib/title'
import NotFound from './NotFound'

export default function Coach() {
  const { slug } = useParams(), c = COACHES.find(x => x.slug === slug)
  return c ? <Page c={c} key={slug} /> : <NotFound />
}
function Page({ c }) {
  useTitle(c.name)
  const ask = '/contact?about=' + encodeURIComponent(c.topic), a = useRef(null), b = useRef(null), d = useRef(null); useMotion(a); useMotion(b); useMotion(d)
  return (
    <>
      <Hero c={c} ask={ask} />
      <div ref={a} className="wrap space">
        <section className="grid gap-8 lg:grid-cols-[760fr_440fr] lg:justify-between lg:gap-20"><h2 className="t-l" data-lines="">{c.title}</h2><div className="t-lead flex flex-col gap-5 text-slate">{c.paras.map(p => <p key={p} data-rise="">{p}</p>)}</div></section>
        <section className={`mt-14 grid items-center gap-8 lg:mt-32 ${c.second ? 'lg:grid-cols-[560fr_720fr] lg:gap-20' : ''}`}>{c.second && <Pic n={c.second} pos={[.5, 0, 1.08]} drift={4} alt={c.name + ' with a racket, watching the ball'} sizes="(min-width:1024px) 40vw, 94vw" className="h-[470px] lg:h-[clamp(560px,53vw,760px)]" />}
          <div><blockquote className={c.second ? 't-l' : 't-xl max-w-[14em]'} data-lines="">“{c.quote[0]}”</blockquote><p className="t-lead mt-6 max-w-[27em] text-slate" data-rise="">{c.quote[1]}</p></div></section>
      </div>
      <Patterns c={c} />
      <Sets c={c} />
      <div ref={b} className="wrap space">
        <section className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-20"><h2 className="t-m max-w-[11em]" data-lines="">Qualified to stand on that side of the net.</h2><ul>{c.quals.map(([x, y]) => <li key={x} data-rise="" className="flex flex-col gap-1 border-b border-mist py-5 max-lg:first:border-t lg:flex-row lg:items-center lg:justify-between lg:py-[26px]"><span className="t-xs">{x}</span><span className="t-small text-slate">{y}</span></li>)}</ul></section>
        <section className="mt-20 lg:mt-40"><h2 className="t-l" data-lines="">Train with {c.first}</h2><div className={`mt-8 grid gap-3 lg:mt-12 lg:gap-5 ${c.programmes.length > 1 ? 'lg:grid-cols-2' : ''}`}>{c.programmes.map(s => { const p = PROGRAMMES.find(x => x.slug === s); return <Go key={s} to={'/programmes/' + s} data-fly-scope="" className="on-blue group relative block text-white"><Pic n={p.photo} pos={p.card || p.hero} pm={p.card || p.heroM} data-fly="" drift={4} alt="" sizes="(min-width:1024px) 48vw, 94vw" className="h-[300px] lg:h-[520px]"><div className="shade h-3/5" /></Pic><Disc className="absolute right-4 top-4 bg-white text-ink lg:right-7 lg:top-7" /><div className="absolute bottom-5 left-5 lg:bottom-8 lg:left-8"><p className="t-m max-lg:text-2xl!">{p.name}</p><p className="t-body mt-1">{p.short}</p></div></Go> })}</div></section>
      </div>
      <Last c={c} ask={ask} />
    </>
  )
}
function Hero({ c, ask }) {
  const r = useRef(null), fly = useRef(arriving.photo).current
  useMotion(r, ({ one }) => {
    if (!fly) gsap.from(one('[data-bg]'), { scale: 1.12, duration: 2.2 })
    gsap.from(one('[data-tint]'), { opacity: 0, duration: 1.1, delay: fly ? .35 : 0, ease: 'power1.out' })
    gsap.to(one('[data-deep]'), { yPercent: 8, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true } })
  })
  return (
    <section ref={r} className="card on-blue flex h-[calc(100svh-16px)] max-h-[980px] min-h-[600px] flex-col justify-between bg-navy pt-[88px] text-white lg:min-h-[600px] lg:pt-[124px]">
      <div data-deep="" className="absolute inset-0 -z-10"><div data-bg="" className="absolute inset-0"><Pic n={c.photo} pos={c.hero} pm={c.heroM} reveal={false} eager data-land="" alt="" className="flat h-full" /></div><div data-tint="" data-over="" className="absolute inset-0"><div className="shade h-2/3" /><div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-navy/70 to-transparent" /></div></div>
      <div data-over="" className="in"><Crumbs to="/coaches" a="Coaches" b={c.name} /></div>
      <div data-over="" className="in pb-5 lg:pb-12"><h1 className="t-hero" data-lines="now"><Br t={c.name.replace(' ', '\n')} on="max-lg:block" /></h1><div className="mt-3 flex flex-col gap-6 lg:mt-5 lg:flex-row lg:items-end lg:justify-between"><p className="t-lead" data-now="">{c.role}</p><div data-now=""><Btn to={ask} kind="lime" className="w-full lg:w-auto">Enquire about {c.first}</Btn></div></div></div>
    </section>
  )
}

/* The point is played out shot by shot. Coordinates belong to a court 856 by 374, turned upright on phones. */
function Patterns({ c }) {
  const r = useRef(null), svg = useRef(null), [k, setK] = useState(0), [run, setRun] = useState(0), [wide, setWide] = useState(innerWidth >= 1024), p = c.patterns[k], live = useRef(false)
  useMotion(r)
  useLayoutEffect(() => { const m = matchMedia('(min-width:1024px)'), f = () => setWide(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  const at = (x, y) => wide ? [x, y] : [y, 856 - x]
  const curve = ([a, b, x, y], i) => { const [x0, y0] = at(a, b), [x1, y1] = at(x, y), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), k = (i % 2 ? -1 : 1) * l * .07; return `M${x0} ${y0}Q${(x0 + x1) / 2 + dy / l * k} ${(y0 + y1) / 2 - dx / l * k} ${x1} ${y1}` }
  const z = (() => { const [x, y, w, h] = p.zone; return wide ? { x, y, width: w, height: h } : { x: y, y: 856 - x - w, width: h, height: w } })()
  useLayoutEffect(() => {
    if (isStill()) return
    const ctx = gsap.context(() => {
      const ps = svg.current.querySelectorAll('[data-shot]'), ns = svg.current.querySelectorAll('[data-n]'), b = svg.current.querySelector('[data-b]')
      const tl = gsap.timeline(live.current ? {} : { scrollTrigger: { trigger: svg.current, start: 'top 68%', once: true, onEnter: () => { live.current = true } } })
      gsap.set(ps, { opacity: i => i % 2 ? 0 : 1 }); gsap.set([...ps].filter((_, i) => i % 2 === 0), { drawSVG: '0%' }); gsap.set(ns, { scale: 0, transformOrigin: '50% 50%' })
      tl.from(svg.current.querySelector('[data-z]'), { opacity: 0, duration: .8 }, 0)
      ps.forEach((s, i) => {
        const t = .15 + i * .92, o = { path: s, align: s, alignOrigin: [.5, .5] }
        tl.to(ns[i], { scale: 1, duration: .5 }, t - .05)
          .fromTo(b, { motionPath: { ...o, start: 0, end: 0 } }, { motionPath: { ...o, start: 0, end: 1 }, duration: .9, ease: 'sine.inOut', immediateRender: i === 0 }, t)
        i % 2 ? tl.to(s, { opacity: 1, duration: .7, ease: 'none' }, t + .1) : tl.to(s, { drawSVG: '100%', duration: .9, ease: 'sine.inOut' }, t)
      })
    }, svg)
    return () => ctx.revert()
  }, [k, wide, run])
  const last = at(...p.shots.at(-1).slice(2))
  return (
    <section ref={r} className="card in surface on-blue pb-5 pt-10 lg:pb-16 lg:pt-12"><h2 className="t-l" data-lines=""><Br t={c.patternsTitle} /></h2>
      <div className="mt-9 grid gap-7 lg:mt-24 lg:grid-cols-[374px_1fr] lg:gap-14">
        <div className="flex flex-col gap-2 max-lg:order-2 lg:gap-3" role="group" aria-label="Patterns">{c.patterns.map((x, i) => <button key={x.t} type="button" aria-pressed={i === k} data-rise="" onClick={() => { live.current = true; i === k ? setRun(run + 1) : setK(i) }} className={`relative overflow-hidden rounded-[20px] px-6 py-5 text-left transition-colors duration-300 active:scale-[.985] ${i === k ? 'text-ink' : ''}`}><i className="absolute inset-0 bg-navy/20 lg:bg-navy/0" /><i className={`absolute inset-0 bg-white transition-opacity duration-300 ${i === k ? '' : 'opacity-0'}`} /><span className="t-xs relative block">{x.t}</span><span className="t-body relative mt-1 block opacity-85">{x.d}</span></button>)}</div>
        <div><svg ref={svg} viewBox={wide ? '-30 -30 916 434' : '-26 -20 426 896'} className="w-full overflow-visible max-lg:mx-auto max-lg:max-w-[330px]" fill="none" role="img" aria-label={p.note}>
          <rect data-z="" key={'z' + k + wide} {...z} fill="#fff" fillOpacity=".2" />
          <g transform={wide ? undefined : 'translate(0 856) rotate(-90)'}><path d="M1.5 1.5H854.5V372.5H1.5ZM0 38H856M0 336H856M196 38V336M660 38V336M196 187H660" stroke="#fff" strokeWidth="3" /><path d="M428 -26V400" stroke="#071b35" strokeWidth="5" /></g>
          {p.shots.map((s, i) => <path key={k + '-' + i} data-shot="" d={curve(s, i)} stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray={i % 2 ? '1 9' : undefined} />)}
          {p.shots.map((s, i) => { const [x, y] = at(s[0], s[1]); return <g key={k + 'n' + i} data-n=""><circle cx={x} cy={y} r="18" fill="#fff" /><text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="700" fill="#171b22">{i + 1}</text></g> })}
          <image data-b="" key={'b' + k + wide} href="/img/ball-96.webp" width="38" height="38" x={isStill() ? last[0] - 19 : 0} y={isStill() ? last[1] - 19 : 0} />
        </svg><p className="t-lead mt-6 lg:mt-10" key={'t' + k}><span className="block animate-[vt-in_.6s_ease-out_both]">{p.note}</span></p></div>
      </div>
    </section>
  )
}
function Sets({ c }) {
  const r = useRef(null)
  useMotion(r, ({ q, one }) => { gsap.from(q('[data-dig]'), { yPercent: -110, duration: 1.2, stagger: .09, scrollTrigger: { trigger: one('ol'), start: 'top 78%', once: true } }) })
  return (
    <section ref={r} className="card in bg-navy pb-8 pt-10 text-white lg:pb-16 lg:pt-[72px]"><h2 className="t-l" data-lines=""><Br t={c.setsTitle} /></h2>
      <ol className="mt-9 grid gap-9 lg:mt-20 lg:grid-cols-3">{c.sets.map(([a, b, t, d]) => <li key={t} className="max-lg:flex max-lg:gap-4"><div className="flex flex-none gap-1 lg:mb-8 lg:gap-2" role="img" aria-label={`${a} ${b}`}>{[[a, b], [b, a]].map(([x, y], i) => <span key={i} className={`t-m grid h-[68px] w-12 place-items-center overflow-hidden rounded-[12px] lg:h-[152px] lg:w-[120px] lg:rounded-[18px] lg:text-[96px]! ${+x > +y ? 'bg-white text-ink' : 'bg-white/12'}`}><span data-dig="" className="block">{x}</span></span>)}</div><div data-rise=""><p className="t-s">{t}</p><p className="t-lead mt-1 max-w-[17em] opacity-90 lg:mt-2">{d}</p></div></li>)}</ol>
    </section>
  )
}
function Last({ c, ask }) {
  const r = useRef(null), n = COACHES[(COACHES.indexOf(c) + 1) % COACHES.length]
  useMotion(r, ({ one, desk }) => {
    gsap.fromTo(one('[data-b]'), { x: desk ? -260 : -120, y: desk ? 220 : 120, rotation: -260 }, { x: 40, y: -60, rotation: 160, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top bottom', end: 'bottom 60%', scrub: .6 } })
  })
  return (
    <div ref={r} className="grid gap-2 lg:grid-cols-[920fr_472fr] lg:gap-4">
      <section className="card in sky on-blue flex min-h-[480px] flex-col justify-between pb-5 pt-10 lg:min-h-[560px] lg:pb-12 lg:pt-12"><h2 className="t-l" data-lines=""><Br t={c.call[0]} /></h2><Ball data-b="" className="absolute right-[12%] top-[46%] -z-10 w-16" /><div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><p className="t-lead max-w-[22em]" data-rise="">{c.call[1]}</p><div data-rise=""><Btn to={ask} kind="lime" className="w-full lg:w-auto">Enquire about {c.first}</Btn></div></div></section>
      <Go to={'/coaches/' + n.slug} data-fly-scope="" className="on-blue group relative block text-white"><Pic n={n.photo} pos={n.next} pm={n.nextM || [n.heroM[0], .35, 1.05]} data-fly="" drift={4} alt="" sizes="(min-width:1024px) 34vw, 100vw" className="h-[260px] rounded-3xl! lg:h-full lg:min-h-[560px] lg:rounded-[32px]!"><div className="shade h-3/5" /></Pic><div className="absolute inset-x-5 bottom-5 flex items-end justify-between lg:inset-x-8 lg:bottom-8"><div><p className="t-body">Next coach</p><p className="t-m">{n.name}</p></div><Disc className="bg-white text-ink" /></div></Go>
    </div>
  )
}
