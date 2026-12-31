import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { glideToEl, gsap, isStill, useMotion } from '../lib/motion'
import { Ball, Br, Btn, Icon, Logo, Shot } from '../components/ui'
import Enquiry from '../components/Enquiry'
import { MEMBERSHIPS as MS, ROWS } from '../lib/data'
import { useTitle } from '../lib/title'

const FAN = ['club', 'performance', 'junior', 'private']
export default function Membership() {
  useTitle('Membership')
  const [q, setQ] = useSearchParams(), ask = MS.some(m => m.id === q.get('plan')) ? q.get('plan') : 'performance'
  const [id, setId] = useState(ask), [topic, setTopic] = useState('Membership')
  useEffect(() => setId(ask), [ask])
  // The address keeps the choice, so it can be shared and survives going back.
  const pick = v => { setId(v); setQ({ plan: v }, { replace: true, preventScrollReset: true }) }
  const plan = MS.find(m => m.id === id)
  return <><Hero id={id} pick={pick} /><Detail plan={plan} pick={pick} /><Compare id={id} pick={pick} /><Join plan={plan} topic={topic} setTopic={setTopic} /></>
}

const LOOK = {
  club: 'bg-navy text-white', performance: 'surface text-white', junior: 'bg-linear-to-br from-white to-[#dce8fb] text-ink', private: 'bg-linear-to-b from-electric to-royal text-white',
}
const Art = ({ id }) => id === 'club' ? <svg viewBox="0 0 300 440" className="absolute inset-0 h-full w-full" fill="none" stroke="#3987ff" strokeWidth="3" aria-hidden="true"><path d="M44 400V104H256V400M70 400V104M230 400V104M70 230H230M150 230V400" /><path d="M0 330h300v110H0z" fill="#071b35" stroke="none" opacity=".72" /></svg>
  : id === 'performance' ? <><Shot src="/img/shadow-1700.avif" alt="" className="absolute left-[-62%] top-[10%] w-[230%] max-w-none" /><svg className="absolute right-0 top-0 h-1/3 w-2/5" viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"><path d="M-1 -1L11 11" stroke="#fff" strokeWidth="9" vectorEffect="non-scaling-stroke" /></svg><i className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/60 to-transparent" /></>
  : id === 'junior' ? <Ball size={720} className="absolute -right-[16%] top-[26%] w-[76%]" />
  : <><svg viewBox="0 0 300 440" className="absolute inset-0 h-full w-full" fill="none" stroke="#fff" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} strokeWidth="1.8" opacity={.9 - i * .1} d={`M-20 ${230 + i * 17}Q150 ${60 + i * 26} 320 ${230 + i * 17}`} />)}</svg><Ball size={96} className="absolute left-[46%] top-[29%] w-7" /></>

function Pass({ m, on }) {
  return <span className={`relative block h-full overflow-hidden rounded-[22px] text-left shadow-[0_24px_50px_rgb(7_27_53/.28)] ${LOOK[m.id]}`}><Art id={m.id} /><i className="absolute inset-0 rounded-[22px] bg-linear-to-br from-white/25 via-transparent via-40% to-transparent ring-1 ring-inset ring-white/35" /><Logo className="absolute left-6 top-6 h-5 w-auto" dot={m.id === 'junior' ? '#1457d9' : undefined} /><span className="absolute inset-x-6 bottom-6"><span className="t-s block">{m.name}</span><span className="t-small mt-1 block">{m.id === 'junior' ? 'Ages 10 to 17' : m.who}</span></span></span>
}
/* Desktop: a hand of four passes. Phone: a pack, with the chosen one on top. */
function Hero({ id, pick }) {
  const r = useRef(null), cards = useRef({}), dealt = useRef(false)
  const lay = (d, stagger = 0) => {
    const wide = innerWidth >= 1024, k = FAN.indexOf(id)
    FAN.forEach((f, i) => {
      const el = cards.current[f], s = (i - k + 4) % 4
      const w = wide ? { xPercent: 0, x: 0, y: [40, 0, 0, 40][i] - (f === id ? 26 : 0), rotation: [-9, -3, 3, 9][i], scale: 1, zIndex: i } : { x: [0, 52, -46, 26][s], y: [44, 14, 2, -10][s], rotation: [0, 11, -10, 4][s], scale: [1, .95, .93, .9][s], zIndex: 4 - s }
      const { zIndex, ...to } = w
      gsap.set(el, { zIndex }); gsap.to(el, { ...to, duration: isStill() ? 0 : d, delay: i * stagger, overwrite: 'auto' })
    })
  }
  useLayoutEffect(() => { if (dealt.current) lay(.8) }, [id])
  useEffect(() => { const f = () => lay(0); addEventListener('resize', f); return () => removeEventListener('resize', f) })
  useMotion(r, ({ one, desk }) => {
    const h = r.current.offsetHeight
    FAN.forEach((f, i) => gsap.set(cards.current[f], { x: desk ? (1.5 - i) * 300 : 0, y: h * .8, rotation: 0 }))
    gsap.delayedCall(.3, () => { dealt.current = true; lay(1.35, .08) })
    gsap.to(one('[data-hand]'), { y: desk ? 60 : 30, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true } })
  })
  useLayoutEffect(() => { if (isStill()) { dealt.current = true; lay(0) } }, [])
  return (
    <section ref={r} className="card sky on-blue min-h-[760px] pt-[84px] lg:h-[1000px] lg:pt-[96px]">
      <h1 className="t-hero in max-lg:text-[clamp(44px,13vw,96px)]! lg:text-center" data-lines="now"><Br t={'Carry the club\nwith you.'} /></h1>
      <div data-hand="" className="mx-auto mt-10 h-[440px] w-[236px] max-lg:relative lg:mt-9 lg:grid lg:w-[min(94%,1290px)] lg:grid-cols-4 lg:gap-5 lg:px-6">
        {FAN.map(f => { const m = MS.find(x => x.id === f); return <button key={f} ref={el => { cards.current[f] = el }} type="button" aria-label={`Show ${m.name}`} aria-pressed={f === id} onClick={() => { const again = f === id; pick(f); if (again || innerWidth >= 1024) glideToEl(document.getElementById('plans')) }} className="block rounded-[22px] will-change-transform max-lg:absolute max-lg:inset-x-0 max-lg:top-0 max-lg:h-[350px] lg:h-[440px]"><Pass m={m} on={f === id} /></button> })}
      </div>
    </section>
  )
}

function Detail({ plan, pick }) {
  const r = useRef(null), blob = useRef(null), tabs = useRef({}), num = useRef(null), first = useRef(true), list = useRef(null), card = useRef(null)
  useMotion(r)
  useLayoutEffect(() => {
    const el = tabs.current[plan.id], put = d => gsap.to(blob.current, { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, duration: d, overwrite: true })
    put(first.current || isStill() ? 0 : .5)
    const ro = new ResizeObserver(() => put(0)); let live = false
    const t = setTimeout(() => { live = true; ro.observe(r.current) }, 700)
    if (!first.current && !isStill()) {
      const c = gsap.context(() => {
        gsap.from('[data-row]', { y: 22, opacity: 0, duration: .7, stagger: .045, clearProps: 'all' })
        gsap.from('[data-swap]', { y: 18, opacity: 0, duration: .6, stagger: .05, clearProps: 'all' })
        const v = { n: +num.current.dataset.n || plan.price }
        gsap.to(v, { n: plan.price, duration: .8, ease: 'power3.out', onUpdate: () => { num.current.textContent = '$' + Math.round(v.n) } })
      }, r)
      num.current.dataset.n = plan.price
      return () => { clearTimeout(t); live && ro.disconnect(); c.kill(); gsap.set(r.current.querySelectorAll('[data-row],[data-swap]'), { clearProps: 'all' }) }
    }
    num.current.dataset.n = plan.price; first.current = false
    return () => { clearTimeout(t); ro.disconnect() }
  }, [plan])
  const key = (e, i) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = MS[(i + d + 4) % 4].id; pick(n); tabs.current[n].focus() }
  return (
    <section ref={r} id="plans" className="wrap space pb-0!">
      <div className="relative mx-auto grid w-full grid-cols-2 gap-2 rounded-[28px] lg:flex lg:w-max lg:gap-0 lg:bg-ice lg:p-[7px]" role="tablist" aria-label="Memberships" data-rise="">
        {MS.map(m => <i key={m.id} aria-hidden="true" className="pointer-events-none hidden" />)}
        <i ref={blob} className="absolute left-0 top-0 z-1 rounded-full bg-navy" />
        {MS.map((m, i) => <button key={m.id} ref={el => { tabs.current[m.id] = el }} role="tab" type="button" id={'tab-' + m.id} aria-selected={m === plan} aria-controls="plan-panel" tabIndex={m === plan ? 0 : -1} onKeyDown={e => key(e, i)} onClick={() => pick(m.id)} className="t-label relative h-[52px] rounded-full px-4 max-lg:bg-ice lg:px-7"><span className={`relative z-2 transition-colors duration-300 ${m === plan ? 'text-white' : ''}`}><span className="lg:hidden">{m.id === 'private' ? 'Private Coaching' : m.name}</span><span className="max-lg:hidden">{m.name}</span></span></button>)}
      </div>
      <div id="plan-panel" role="tabpanel" aria-labelledby={'tab-' + plan.id} className="mt-5 grid gap-2 lg:mt-12 lg:grid-cols-[560fr_780fr] lg:gap-5">
        <div ref={card} className="on-blue flex min-h-[380px] flex-col justify-between rounded-3xl bg-royal p-5 text-white lg:min-h-[620px] lg:rounded-[28px] lg:p-10" data-rise="">
          <div><h2 className="t-l" data-swap="">{plan.name}</h2><p className="t-lead mt-2 max-w-[21em]" data-swap="">{plan.text}</p></div>
          <div><p className="mb-6 flex items-end gap-4"><span ref={num} className="t-hero leading-none! tabular-nums" aria-label={`$${plan.price}`}>${plan.price}</span><span className="t-lead whitespace-nowrap pb-1 lg:pb-3">{plan.per},<br />starting price</span></p><Btn kind="lime" className="max-lg:w-full" onClick={() => glideToEl(document.getElementById('join'), -10)}>Enquire about {plan.short || plan.name}</Btn></div>
        </div>
        <ul ref={list} className="flex flex-col justify-center rounded-3xl bg-white px-5 py-3 lg:rounded-[28px] lg:px-10" data-rise="">{plan.has.map(([i, a, b], k) => <li key={k} className="border-mist not-first:border-t"><div data-row="" className="flex items-center gap-5 py-[18px] lg:gap-6 lg:py-6"><span className="grid flex-none place-items-center rounded-[16px] text-royal max-lg:self-start max-lg:pt-1 lg:size-14 lg:bg-ice"><Icon n={i} /></span><div><p className="t-xs">{a}</p><p className="t-body text-slate">{b}</p></div></div></li>)}</ul>
      </div>
    </section>
  )
}

const Cell = ({ v, on }) => <span className={`flex items-center gap-2 ${v === 'Not included' ? 'text-slate' : ''}`}>{v === 'Included' && <Icon n="TickCircle" size={22} className="text-royal" />}{v}</span>
function Compare({ id, pick }) {
  const r = useRef(null), i = MS.findIndex(m => m.id === id), [other, setOther] = useState('club')
  useMotion(r)
  const b = MS.find(m => m.id === (other === id ? (id === 'club' ? 'performance' : 'club') : other)), a = MS[i]
  const sel = (m, on, set, l) => <div className="relative"><select aria-label={l} value={m.id} onChange={e => set(e.target.value)} className={`t-label h-[52px] w-full appearance-none rounded-[16px] pl-4 pr-9 transition-colors duration-300 ${on ? 'bg-royal text-white' : 'bg-ice'}`}>{MS.map(x => <option key={x.id} value={x.id} disabled={x === (on ? b : a)} className="bg-white text-ink">{x.short || x.name}</option>)}</select><Icon n="ArrowDown2" size={18} className={`pointer-events-none absolute right-3 top-[17px] ${on ? 'text-white' : ''}`} /></div>
  return (
    <section ref={r} className="wrap space"><h2 className="t-l" data-lines="">Side by side.</h2>
      <div className="relative mt-12 max-lg:hidden" data-rise="">
        {/* One column of colour that slides to the membership you choose */}
        <div className="absolute inset-y-0 left-[17.6%] w-[20.6%] rounded-[24px] bg-ice transition-transform duration-700 ease-glide" style={{ transform: `translateX(${i * 100}%)` }} />
        <table className="relative w-full table-fixed border-collapse text-left"><colgroup><col style={{ width: '17.6%' }} />{MS.map(m => <col key={m.id} style={{ width: '20.6%' }} />)}</colgroup>
          <thead><tr><td />{MS.map(m => <th key={m.id} scope="col" className="t-s px-7 pb-6 pt-9 font-medium">{m.short || m.name}</th>)}</tr></thead>
          <tbody className="t-body">{ROWS.map((t, k) => <tr key={t} className="border-t border-mist"><th scope="row" className="py-[22px] font-medium text-slate">{t}</th>{MS.map((m, j) => <td key={m.id} className="px-7 font-semibold"><Cell v={m.row[k]} on={i === j} /></td>)}</tr>)}
            <tr><td />{MS.map(m => <td key={m.id} className="px-7 pb-7 pt-5"><Btn kind={m.id === id ? 'navy' : 'white'} arrow={m.id !== id} aria-pressed={m.id === id} aria-label={m.id === id ? `${m.name}, selected` : `Choose ${m.name}`} onClick={() => pick(m.id)} className="ring-1 ring-inset ring-mist">{m.id === id ? 'Selected' : 'Choose'}</Btn></td>)}</tr></tbody></table>
      </div>
      <div className="mt-4 lg:hidden"><p className="t-lead mb-7 text-slate" data-rise="">Pick any two memberships.</p>
        <div className="grid grid-cols-2 gap-2">{sel(a, true, pick, 'First membership')}{sel(b, false, setOther, 'Second membership')}</div>
        <dl className="mt-5">{ROWS.map((t, k) => <div key={t} className="border-mist py-4 not-first:border-t"><dt className="t-small text-slate">{t}</dt><div className="grid grid-cols-2 gap-2">{[a, b].map((m, j) => <dd key={j} className="t-xs text-lg!"><span key={m.id} className="block animate-[vt-in_.45s_ease-out_both]"><Cell v={m.row[k]} /></span></dd>)}</div></div>)}</dl>
        <div className="mt-3 grid grid-cols-2 gap-2"><Btn arrow={false} className="justify-center! px-3!" aria-pressed="true">Selected</Btn><Btn kind="ice" className="px-4!" onClick={() => { const o = a.id; pick(b.id); setOther(o) }}>Choose {(b.short || b.name).replace('Performance', 'this')}</Btn></div>
      </div>
    </section>
  )
}
function Join({ plan, topic, setTopic }) {
  const r = useRef(null)
  useMotion(r, ({ one }) => {
    gsap.fromTo(one('[data-shadow]'), { xPercent: -8, yPercent: -8, rotation: -3 }, { xPercent: 4, yPercent: 5, rotation: 1.5, ease: 'none', scrollTrigger: { trigger: r.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from(one('[data-court]'), { scaleY: 0, transformOrigin: '0 0', duration: 1.5, scrollTrigger: { trigger: r.current, start: 'top 60%', once: true } })
  })
  return (
    <section ref={r} id="join" className="card in surface on-blue pb-3 pt-10 max-lg:px-2.5! lg:grid lg:min-h-[900px] lg:grid-cols-[1fr_680px] lg:gap-10 lg:pb-12 lg:pt-12">
      <Shot data-shadow="" src="/img/shadow-1700.avif" alt="" loading="lazy" className="absolute left-[-13%] top-[16%] w-[71%] max-w-none max-lg:hidden" /><i data-court="" className="absolute inset-y-0 left-[39%] w-[18px] bg-white max-lg:hidden" />
      <h2 className="t-xl relative max-lg:mb-7 max-lg:px-2.5" data-lines="">Your place<br />is on court.</h2>
      <div className="relative lg:self-center" data-rise=""><Enquiry topic={topic} onTopic={setTopic} plan={plan} top={
        <div className="flex items-center justify-between gap-3 rounded-[16px] bg-ice px-4 py-3.5"><p className="t-label flex items-center gap-3"><Icon n="TickCircle" className="flex-none text-royal" /><span key={plan.id} className="animate-[vt-in_.5s_ease-out_both]">{plan.name}, from ${plan.price} {plan.per}</span></p><button type="button" className="t-label link -my-3 py-3 text-royal after:bottom-2!" onClick={() => glideToEl(document.getElementById('plans'))}>Change</button></div>} /></div>
    </section>
  )
}
