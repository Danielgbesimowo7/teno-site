import { useLayoutEffect, useRef, useState } from 'react'
import { glideToEl, gsap, isStill, useMotion } from '../lib/motion'
import { Ball, Br, Btn, Go, Head, Icon, Pic } from '../components/ui'
import { COACHES, GOALS, PROGRAMMES } from '../lib/data'
import { useTitle } from '../lib/title'

export default function Coaches() {
  useTitle('Coaches')
  return <><Hero /><Find /><Three /><Promise3 /></>
}
function Hero() {
  const r = useRef(null)
  useMotion(r, ({ q }) => {
    gsap.from(q('[data-c]'), { y: 220, opacity: 0, duration: 1.4, stagger: .1, delay: .2, clearProps: 'transform,opacity' })
    gsap.from(q('[data-c] .pic-in'), { scale: 1.2, duration: 1.9, stagger: .1, delay: .2 })
  })
  return (
    <section ref={r} className="card sky on-blue min-h-[720px] pt-[84px] lg:min-h-0 lg:pt-[96px]">
      <h1 className="t-hero in max-lg:text-[clamp(44px,12.8vw,96px)]! lg:text-center lg:text-[clamp(90px,11vw,184px)]!" data-lines="now"><Br t={'Meet the other half\nof the court.'} /></h1>
      <div className="mt-10 flex gap-2 px-5 pb-5 lg:mt-9 lg:gap-4 lg:px-10 lg:pb-7">
        {COACHES.map((c, i) => (
          <div key={c.slug} data-c="" className={`min-w-0 max-lg:flex-1 ${['lg:flex-[668]', 'max-lg:mt-7 lg:flex-[314]', 'max-lg:mt-14 lg:flex-[314]'][i]}`}><Go to={'/coaches/' + c.slug} data-fly-scope="" className="group relative block text-white">
            <Pic n={c.photo} pos={c.lineup} pm={[[.455, .3, 1.35], [.53, 0, 1.3], [.44, .5, 1]][i]} reveal={false} eager data-fly="" alt="" sizes={i ? '(min-width:1024px) 23vw, 34vw' : '(min-width:1024px) 48vw, 60vw'} className="h-[370px] lg:h-[clamp(430px,39vw,560px)] [&_img]:transition-[scale] [&_img]:duration-[1.2s] [&_img]:ease-glide lg:group-hover:[&_img]:[scale:calc(var(--z)*1.04)]"><div className="shade h-1/2" /></Pic>
            <div className="absolute inset-x-3 bottom-4 flex items-end justify-between lg:inset-x-7 lg:bottom-6"><div><p className={i ? 't-xs lg:text-[32px]' : 't-xs lg:text-5xl'}>{c.name}</p><p className="t-body max-lg:hidden">{c.role}</p></div>{!i && <span className="btn btn-white max-xl:hidden!">Read Marco's profile<span className="arr"><Icon n="ArrowRight" size={20} /></span></span>}</div>
          </Go></div>
        ))}
      </div>
    </section>
  )
}

const Face = ({ c, size = 92 }) => <span className="block flex-none overflow-hidden rounded-full" style={{ width: size, height: size }}><Pic n={c.photo} pos={c.face} reveal={false} sizes={size * c.face[2] + 'px'} alt="" className="h-full rounded-full!" /></span>
/* You pick a goal; the ball crosses the net and the coach who catches it lights up. */
function Find() {
  const r = useRef(null), box = useRef(null), svg = useRef(null), ball = useRef(null), goals = useRef([]), men = useRef([]), at = useRef(null), first = useRef(true)
  const [g, setG] = useState(2), [caught, setCaught] = useState(2), [size, setSize] = useState(0)
  useMotion(r, ({ one, desk }) => { gsap.from(one('[data-net]'), { [desk ? 'scaleY' : 'scaleX']: 0, transformOrigin: desk ? '50% 100%' : '0 0', duration: 1.2, scrollTrigger: { trigger: box.current, start: 'top 60%', once: true } }) })
  useLayoutEffect(() => { let w = box.current.offsetWidth; const ro = new ResizeObserver(() => { if (box.current.offsetWidth !== w) { w = box.current.offsetWidth; at.current = null; setSize(w) } }); ro.observe(box.current); return () => ro.disconnect() }, [])
  useLayoutEffect(() => {
    const B = box.current.getBoundingClientRect(), wide = innerWidth >= 1024
    const line = (i, to) => {
      const a = goals.current[i].getBoundingClientRect(), b = men.current[to].getBoundingClientRect(), x0 = a.right - B.left, y0 = a.top + a.height / 2 - B.top
      if (wide) { const x3 = b.left - B.left - 24, y3 = b.top + b.height / 2 - B.top, top = Math.min(y0, y3, 270) - 130 - i * 4; return { x0, y0, d: `M${x0} ${y0}C${x0 + (x3 - x0) * .28} ${top} ${x0 + (x3 - x0) * .62} ${top} ${x3} ${y3}` } }
      const x3 = b.right - B.left - 34, y3 = b.top + b.height / 2 - B.top, X = B.width + 14; return { x0, y0, d: `M${x0} ${y0}C${X} ${y0} ${X} ${y0 + 60} ${X - 18} ${(y0 + y3) / 2}S${x3 + 22} ${y3 - 40} ${x3} ${y3}` }
    }
    svg.current.querySelectorAll('[data-ghost]').forEach((p, i) => p.setAttribute('d', wide ? line(i, GOALS[i][1]).d : ''))
    const l = line(g, GOALS[g][1]), p = svg.current.querySelector('[data-main]'); p.setAttribute('d', l.d)
    const len = p.getTotalLength(), end = p.getPointAtLength(len), a = at.current ||= { x: l.x0, y: l.y0, r: 0 }, put = () => gsap.set(ball.current, { x: a.x, y: a.y, rotation: a.r })
    const quick = isStill(); if (quick) { a.x = end.x; a.y = end.y; put(); setCaught(GOALS[g][1]); gsap.set(p, { drawSVG: '100%' }); return }
    put(); const s = { t: 0 }, tl = gsap.timeline(first.current ? { scrollTrigger: { trigger: box.current, start: 'top 55%', once: true } } : {})
    if (!first.current) setCaught(-1); first.current = false
    gsap.set(p, { drawSVG: '0%' })
    tl.to(a, { x: l.x0, y: l.y0, r: a.r - 120, duration: Math.hypot(a.x - l.x0, a.y - l.y0) > 4 ? .42 : .01, ease: 'both', onUpdate: put })
      .to(s, { t: 1, duration: 1.15, ease: 'sine.inOut', onUpdate() { const q = p.getPointAtLength(len * s.t); a.x = q.x; a.y = q.y; a.r += 7; put(); gsap.set(p, { drawSVG: `0% ${s.t * 100}%` }) } })
      .call(() => setCaught(GOALS[g][1]), null, '-=.12')
    return () => tl.kill()
  }, [g, size])
  return (
    <section ref={r} className="card surface on-blue pb-5 pt-10 lg:pb-[112px] lg:pt-12">
      <div className="in"><Head light title={'Say what you want.\nSee who returns it.'} text="Choose a goal and follow the ball over the net to the coach who works on it." /></div>
      <div ref={box} className="relative mt-8 px-5 lg:mt-14 lg:grid lg:h-[590px] lg:grid-cols-[380px_400px] lg:justify-between lg:px-12">
        <svg ref={svg} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden="true">{GOALS.map((_, i) => <path key={i} data-ghost="" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />)}<path data-main="" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
        <div className="flex flex-col gap-2 max-lg:w-[74%] lg:gap-[30px]" role="group" aria-label="Your goal">{GOALS.map(([t], i) => <button key={t} ref={el => { goals.current[i] = el }} type="button" aria-pressed={g === i} onClick={() => setG(i)} className={`t-label relative h-[52px] overflow-hidden rounded-full px-5 text-left transition-colors duration-300 active:scale-[.98] lg:h-[76px] lg:px-[26px] lg:text-[22px]! ${g === i ? 'text-ink' : ''}`}><i className="absolute inset-0 bg-navy/30" /><i className={`absolute inset-0 origin-left bg-white transition-[opacity] duration-300 ${g === i ? '' : 'opacity-0'}`} /><span className="relative">{t}</span></button>)}</div>
        <i data-net="" className="absolute bg-white max-lg:hidden lg:bottom-0 lg:left-1/2 lg:-ml-1 lg:h-[348px] lg:w-2 lg:rounded-t" />
        <div className="relative -mx-5 my-9 h-1.5 bg-white lg:hidden" />
        <div className="flex flex-col gap-2 lg:gap-[54px] lg:pt-7">{COACHES.map((c, i) => <Go key={c.slug} ref={el => { men.current[i] = el }} to={'/coaches/' + c.slug} className={`relative flex items-center gap-4 overflow-hidden rounded-full p-2 pr-12 transition-colors duration-500 lg:gap-5 lg:p-3 lg:pr-16 ${caught === i ? 'text-ink' : ''}`}><i className="absolute inset-0 bg-navy/30" /><i className={`absolute inset-0 bg-white transition-opacity duration-500 ${caught === i ? '' : 'opacity-0'}`} /><span className="relative max-lg:hidden"><Face c={c} /></span><span className="relative lg:hidden"><Face c={c} size={72} /></span><span className="relative"><span className="t-xs block">{c.name}</span><span className="t-body block opacity-85 max-lg:text-[15px]">{c.tag}</span></span></Go>)}</div>
        <div ref={ball} className="pointer-events-none absolute left-0 top-0 z-10"><Ball size={96} className="-ml-5 -mt-5 w-10" /></div>
      </div>
      <i className="absolute inset-x-0 bottom-[104px] h-2 bg-white max-lg:hidden" />
      <p className="sr-only" aria-live="polite">{caught >= 0 && `${GOALS[g][0]}: ${COACHES[GOALS[g][1]].name}`}</p>
    </section>
  )
}
function Three() {
  const r = useRef(null); useMotion(r)
  return (
    <section ref={r} className="wrap space"><h2 className="t-l mb-10 lg:mb-14" data-lines="">Three coaches,<br />three ways in.</h2>
      {COACHES.map(c => (
        <article key={c.slug} data-fly-scope="" className="relative grid grid-cols-[132px_1fr] items-end gap-x-4 gap-y-5 py-8 lg:grid-cols-[260px_1fr_1fr] lg:items-center lg:gap-x-15 lg:py-11"><span data-rule="" className="absolute inset-x-0 top-0 h-px bg-mist" />
          <Pic n={c.portrait[0]} pos={c.portrait[1]} data-fly="" alt={c.name} sizes="(min-width:1024px) 700px, 360px" className="h-[165px] lg:h-[320px]" />
          <div className="max-lg:contents"><div><h3 className="t-l max-lg:text-[34px]!" data-lines="">{c.name}</h3><p className="t-lead mt-2 text-royal lg:mt-5" data-rise="">{c.role}</p></div><p className="t-lead col-span-2 max-w-[23em] text-slate lg:mt-4" data-rise="">{c.bio}</p></div>
          <div className="t-body col-span-2 lg:col-span-1 lg:pl-8"><dl data-rise="" className="flex flex-col gap-3"><div className="lg:flex"><dt className="w-[134px] flex-none text-slate">Works on</dt><dd className="font-semibold">{c.works}</dd></div><div className="lg:flex"><dt className="w-[134px] flex-none text-slate">Programmes</dt><dd className="font-semibold">{c.programmes.map(s => PROGRAMMES.find(p => p.slug === s).name).join(', ')}</dd></div></dl><div className="mt-6" data-rise=""><Btn to={'/coaches/' + c.slug}>{`Read ${c.first}'s profile`}</Btn></div></div>
        </article>
      ))}
    </section>
  )
}
function Promise3() {
  const r = useRef(null); useMotion(r)
  return (
    <section ref={r} className="card in bg-ice pb-6 pt-10 lg:pb-16 lg:pt-[72px]"><Head title={'Whoever you choose,\nthis stays the same.'}><Btn to="/contact" kind="lime" className="max-lg:hidden!">Ask who suits you</Btn></Head>
      <dl className="mt-8 grid lg:mt-18 lg:grid-cols-3">{[['4 to 1', 'The most players a coach will ever take in a group session.'], ['2 days', 'The longest you will wait for a coach to answer your enquiry.'], ['1 change', 'What you leave every session with, written down.']].map(([a, b]) => <div key={a} className="py-6 max-lg:border-t max-lg:border-[#c6d8f3]"><dt className="t-xl text-royal" data-lines="">{a}</dt><dd className="t-lead mt-2 max-w-[17em]" data-rise="">{b}</dd></div>)}</dl><Btn to="/contact" kind="lime" className="mt-3 w-full lg:hidden!">Ask who suits you</Btn>
    </section>
  )
}
