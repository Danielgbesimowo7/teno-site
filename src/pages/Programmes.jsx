import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, isStill, useMotion } from '../lib/motion'
import { Ball, Br, Btn, Disc, Go, Head, Icon, Pic } from '../components/ui'
import { LEVELS, PROGRAMMES } from '../lib/data'
import { useTitle } from '../lib/title'

export default function Programmes() {
  useTitle('Programmes')
  const by = s => PROGRAMMES.find(p => p.slug === s), r = useRef(null); useMotion(r)
  return (
    <>
      <Finder />
      <section ref={r} className="wrap space pb-0!">
        <Head title={'Five programmes,\none standard of coaching.'} text="Every one starts with an hour on court, so we can place you properly." />
        <div className="mt-14 flex flex-col gap-16 lg:mt-24 lg:gap-36">
          <Row p={by('elite-performance')} pos={[.5, .85, 1.3]} />
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-5"><Tall p={by('competitive-development')} pos={[.5, .1, 1]} /><Tall p={by('junior-performance')} pos={[.5, 0, 1.05]} /></div>
          <Row p={by('private-coaching')} pos={[.5, .32, 1]} flip />
        </div>
      </section>
      <Wide p={by('athletic-conditioning')} />
      <Decide />
    </>
  )
}

const order = (age, level) => {
  const ok = p => p.who.includes(age) && level >= p.range[0] && level <= p.range[1]
  const width = p => p.range[1] - p.range[0]
  return [...PROGRAMMES].map((p, i) => ({ p, i, on: ok(p) })).sort((a, b) => b.on - a.on || width(b.p) - width(a.p) || a.i - b.i)
}
const why = (p, age, level) => !p.who.includes(age) || p.slug === 'elite-performance' ? p.gate : level < p.range[0] ? 'From ' + LEVELS[p.range[0]].toLowerCase() : 'Up to ' + LEVELS[p.range[1]].toLowerCase()

/* The ball is the control. It follows the hand exactly, then rolls to the nearest level. */
function Finder() {
  const r = useRef(null), track = useRef(null), ball = useRef(null), pos = useRef({ t: 2, h: 0 }), bars = useRef({}), box = useRef(null)
  const [level, setLevel] = useState(2), [age, setAge] = useState('adult'), geo = useRef({}), lv = useRef(2), holding = useRef(false)
  const list = order(age, level)

  const put = useCallback(() => {
    const { L, wide } = geo.current, { t, h } = pos.current, d = (t + .5) / 5 * L
    gsap.set(ball.current, wide ? { x: d, y: -h, rotation: d * 1.4 } : { x: 0, y: d, rotation: d * 2 })
    const n = Math.max(0, Math.min(4, Math.round(t)))
    if (n !== lv.current) { lv.current = n; setLevel(n) }
  }, [])
  const roll = useCallback((n, d = .75) => { gsap.killTweensOf(pos.current); gsap.to(pos.current, { t: n, h: 0, duration: isStill() ? 0 : d, ease: 'back.out(1.3)', onUpdate: put }) }, [put])

  const first = useRef(true)
  const place = useCallback(jump => {
    const wide = geo.current.wide, rows = order(age, lv.current)
    let y = 0
    rows.forEach(({ p }) => { const el = bars.current[p.slug]; gsap.to(el, { y, duration: jump || isStill() ? 0 : .7, overwrite: 'auto' }); y += el.offsetHeight + (wide ? 11 : 8) })
  }, [age])
  useLayoutEffect(() => {
    const m = () => { const wide = innerWidth >= 1024; geo.current = { wide, L: wide ? track.current.offsetWidth : track.current.offsetHeight }; put(); place(true) }
    m(); const ro = new ResizeObserver(m); ro.observe(track.current); return () => ro.disconnect()
  }, [put, place])
  useEffect(() => { if (first.current) { first.current = false; return } place(false) }, [level, age, place])

  const at = e => { const b = track.current.getBoundingClientRect(); return Math.max(-.12, Math.min(4.12, (geo.current.wide ? (e.clientX - b.left) / b.width : (e.clientY - b.top) / b.height) * 5 - .5)) }
  const down = e => { if (e.button) return; holding.current = true; track.current.setPointerCapture(e.pointerId); const t = at(e); gsap.killTweensOf(pos.current); gsap.to(pos.current, { t, duration: isStill() ? 0 : .35, onUpdate: put }) }
  const move = e => { if (!holding.current) return; gsap.killTweensOf(pos.current); pos.current.t += (at(e) - pos.current.t) * .85; put() }
  const up = e => { if (!holding.current) return; holding.current = false; roll(Math.max(0, Math.min(4, Math.round(at(e))))) }
  const key = e => { const d = { ArrowRight: 1, ArrowDown: geo.current.wide ? -1 : 1, ArrowLeft: -1, ArrowUp: geo.current.wide ? 1 : -1 }[e.key]; const n = e.key === 'Home' ? 0 : e.key === 'End' ? 4 : d ? Math.max(0, Math.min(4, lv.current + d)) : null; if (n === null) return; e.preventDefault(); roll(n) }

  useMotion(r, ({ one, q, desk }) => {
    if (desk) { pos.current.h = 430; put(); gsap.to(pos.current, { h: 0, duration: 1.6, delay: .35, ease: 'bounce.out', onUpdate: put }) }
    else { pos.current.t = -.4; put(); gsap.to(pos.current, { t: 2, duration: 1.5, delay: .4, onUpdate: put }) }
    gsap.from(one('[data-base]'), { [desk ? 'scaleX' : 'scaleY']: 0, transformOrigin: '0 0', duration: 1.6, delay: .1 })
    gsap.from(q('[data-mark]'), { opacity: 0, y: 10, stagger: .07, delay: .5, duration: .8 })
    gsap.from(q('[data-bar]'), { opacity: 0, x: -50, stagger: .07, delay: .55, duration: 1.1, clearProps: 'opacity,transform' })
    return () => { pos.current.h = 0; pos.current.t = lv.current; put() }
  })
  return (
    <section ref={r} className="card surface on-blue pb-5 pt-[84px] text-white lg:pb-11 lg:pt-[116px]">
      <div className="in lg:flex lg:justify-between lg:gap-10">
        <h1 className="t-hero max-lg:text-[clamp(44px,12.8vw,96px)]! lg:text-[min(calc(15vw-66px),180px)]!" data-lines="now">Where is your<br />game today?</h1>
        <div className="flex flex-col gap-6 max-lg:mt-4 max-lg:flex-col-reverse lg:w-[316px] lg:items-end lg:pt-9" data-now=""><Toggle age={age} set={setAge} /><p className="t-lead">Move the ball to your level. The programmes that suit you light up.</p></div>
      </div>
      <div className="relative mt-8 lg:mt-14">
        <div className="absolute max-lg:inset-y-0 max-lg:left-[38px] max-lg:w-1.5 lg:inset-x-0 lg:top-0 lg:h-3"><i data-base="" className="block h-full w-full bg-white" /></div>
        <div className="in">
          <div ref={track} className="relative h-[310px] cursor-pointer touch-none select-none lg:h-[86px]" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <div className="flex h-full flex-col lg:flex-row">
              {LEVELS.map((l, i) => <div key={l} data-mark="" className="flex flex-1 items-center gap-5 pl-[21px] lg:flex-col lg:gap-3 lg:p-0"><i className="h-1.5 w-5 flex-none bg-white lg:h-6 lg:w-3" /><span className={`origin-left transition-[scale] duration-500 ease-glide max-lg:pl-3 lg:origin-top ${i === level ? 'scale-125 lg:scale-110' : ''} t-label`}>{l}</span></div>)}
            </div>
            <button ref={ball} type="button" role="slider" aria-label="Your level" aria-orientation="horizontal" aria-valuemin={1} aria-valuemax={5} aria-valuenow={level + 1} aria-valuetext={LEVELS[level]} onKeyDown={key}
              className="absolute cursor-grab touch-none rounded-full active:cursor-grabbing max-lg:-top-[23px] max-lg:left-0 lg:-left-[40px] lg:-top-[68px]"><Ball className="w-[46px] drop-shadow-[0_10px_8px_rgb(7_27_53/.35)] lg:w-20" /></button>
          </div>
        </div>
      </div>
      <div className="in mt-6 lg:mt-8"><div ref={box} className="relative h-[392px] lg:h-[349px]" role="group" aria-label="Programmes for this level">
        {PROGRAMMES.map(p => {
          const on = list.find(x => x.p === p).on
          return (
            <div key={p.slug} ref={el => { bars.current[p.slug] = el }} className="absolute left-0 w-full lg:left-(--l) lg:w-(--w)" style={{ '--l': p.range[0] * 20 + '%', '--w': (p.range[1] - p.range[0] + 1) * 20 + '%' }}>
              <Go to={'/programmes/' + p.slug} data-bar="" className={`relative flex h-[72px] items-center justify-between gap-4 overflow-hidden rounded-[22px] bg-navy/25 pl-5 pr-3 transition-colors duration-500 lg:h-[61px] lg:rounded-full lg:pl-[26px] ${on ? 'text-ink' : 'text-white'}`}>
                <i className={`absolute inset-0 bg-white transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`} />
                <span className="t-xs relative">{p.name}<span className="t-small block opacity-80 lg:hidden">{on ? p.from : why(p, age, level)}</span></span>
                <span className="t-small relative pr-3 transition-opacity duration-300 max-lg:hidden" style={{ opacity: on ? 0 : .95 }}>{on ? '' : why(p, age, level)}</span>
                <span className={`absolute right-2 transition-opacity duration-300 ${on ? '' : 'opacity-0'}`}><Disc className="bg-ice" /></span>
              </Go>
            </div>
          )
        })}
      </div></div>
      <p className="sr-only" aria-live="polite">{LEVELS[level]}: {list.filter(x => x.on).map(x => x.p.name).join(', ')}</p>
    </section>
  )
}
function Toggle({ age, set }) {
  return (
    <div className="relative grid h-14 grid-cols-2 rounded-full bg-navy/30 p-1.5 lg:w-[204px]" role="group" aria-label="Age">
      <i className="absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-white transition-transform duration-[440ms] ease-glide" style={{ transform: age === 'adult' ? 'none' : 'translateX(100%)' }} />
      {[['adult', 'Adult'], ['junior', 'Under 18']].map(([v, l]) => <button key={v} type="button" aria-pressed={age === v} onClick={() => set(v)} className={`t-label relative rounded-full transition-colors duration-300 ${age === v ? 'text-ink' : 'text-white'}`}>{l}</button>)}
    </div>
  )
}

export function Facts({ p, dark }) {
  const line = dark ? 'border-white/40' : 'border-mist'
  const pips = <span className="flex gap-1.5" aria-hidden="true">{LEVELS.map((_, i) => <i key={i} className={`h-1.5 w-[25px] rounded-full ${i >= p.range[0] && i <= p.range[1] ? (dark ? 'bg-white' : 'bg-royal') : dark ? 'bg-white/35' : 'bg-mist'}`} />)}</span>
  return (
    <dl className="t-small w-full max-w-[460px]">
      {[['People', 'For', p.forWho], ['Medal', 'Level', p.from, pips], ['Routing2', 'Focus', p.focus]].map(([i, a, b, x]) => <div key={a} data-rise="" className={`flex min-h-[58px] items-center border-t ${line}`}><dt className={`flex w-[116px] flex-none items-center gap-3 ${dark ? '' : 'text-slate'}`}><Icon n={i} size={20} />{a}</dt><dd className="flex flex-wrap items-center gap-x-4 font-semibold">{x}{b}</dd></div>)}
    </dl>
  )
}
const Photo = ({ p, pos, className, sizes }) => <Go to={'/programmes/' + p.slug} tabIndex={-1} aria-hidden="true" className="group block"><Pic n={p.photo} pos={pos} drift={4} data-fly="" alt="" sizes={sizes} className={`${className} [&_img]:transition-[scale] [&_img]:duration-[1.2s] [&_img]:ease-glide lg:group-hover:[&_img]:[scale:calc(var(--z)*1.04)]`} /></Go>
const Words = ({ p, dark, two }) => <><h3 className={two ? 't-l max-lg:text-[32px]!' : 't-m'} data-lines="">{two ? <Br t={p.name.replace(' ', '\n')} /> : p.name}</h3><p className={`t-lead mb-7 mt-3 max-w-[23em] ${dark ? '' : 'text-slate'}`} data-rise="">{p.text}</p><Facts p={p} dark={dark} /><div className="mt-6" data-rise=""><Btn to={'/programmes/' + p.slug} kind={dark ? 'white' : 'navy'}>View details</Btn></div></>
function Row({ p, pos, flip }) {
  return <article data-fly-scope="" className={`grid items-center gap-7 lg:gap-20 ${flip ? 'lg:grid-cols-[460fr_820fr]' : 'lg:grid-cols-[820fr_460fr]'}`}><div className={flip ? 'lg:order-2' : ''}><Photo p={p} pos={pos} sizes="(min-width:1024px) 58vw, 94vw" className="h-[360px] lg:h-[clamp(520px,50vw,720px)]" /></div><div><Words p={p} two /></div></article>
}
const Tall = ({ p, pos }) => <article data-fly-scope=""><Photo p={p} pos={pos} sizes="(min-width:1024px) 48vw, 94vw" className="mb-8 h-[360px] lg:h-[clamp(420px,39vw,560px)]" /><Words p={p} /></article>
function Wide({ p }) {
  const r = useRef(null); useMotion(r)
  return <article ref={r} data-fly-scope="" className="card on-blue mt-16 bg-navy text-white lg:mt-32"><Pic n={p.photo} pos={[.8, .5, 1.08]} pm={[.92, .4, 1.04]} drift={5} data-fly="" alt="" className="flat absolute! inset-x-0 top-0 h-[430px] lg:h-full" /><div className="absolute inset-0 bg-linear-to-t from-navy from-52% to-transparent to-72% lg:bg-linear-to-r lg:from-navy/95 lg:from-15% lg:to-70%" /><div className="in relative flex min-h-[840px] flex-col justify-end pb-8 lg:min-h-[820px] lg:pb-12"><Words p={p} dark two /></div></article>
}
function Decide() {
  const r = useRef(null); useMotion(r)
  return <section ref={r} className="wrap space flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"><h2 className="t-xl" data-lines="">Between two?<br />Let a coach decide.</h2><div className="lg:w-[380px]"><p className="t-lead mb-6 text-slate" data-rise="">Tell us how you play and what you want next. We will suggest a programme and a first session.</p><div data-rise=""><Btn to="/contact?about=A+programme" kind="lime">Enquire about programmes</Btn></div></div></section>
}
