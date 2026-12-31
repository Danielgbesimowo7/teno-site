import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { gsap, isStill, useMotion } from '../lib/motion'
import { Ball, Br, Icon, Pic } from '../components/ui'
import Enquiry from '../components/Enquiry'
import { TOPICS } from '../lib/data'
import { useTitle } from '../lib/title'

export default function Contact() {
  useTitle('Contact')
  const [q] = useSearchParams(), about = TOPICS.includes(q.get('about')) ? q.get('about') : 'Junior development'
  const [topic, setTopic] = useState(about), r = useRef(null), s2 = useRef(null), s3 = useRef(null)
  useEffect(() => setTopic(about), [about])
  useMotion(r, ({ one }) => { gsap.from(one('[data-form]'), { y: 90, opacity: 0, duration: 1.3, delay: .25, clearProps: 'transform,opacity' }) })
  useMotion(s2); useMotion(s3)
  return (
    <>
      <section ref={r} className="card in surface on-blue grid gap-8 pb-5 pt-[88px] text-white lg:min-h-[960px] lg:grid-cols-[620fr_640fr] lg:items-center lg:gap-14 lg:pb-14 lg:pt-[116px]">
        <div className="flex flex-col lg:h-full lg:justify-between lg:gap-10"><div><h1 className="t-hero" data-lines="now"><Br t={'Your\nserve.'} /></h1><p className="t-lead mt-4 max-w-[21em] lg:mt-10" data-now="">Aim for what you need and tell us a little. A coach will send it back within two days.</p></div><Target topic={topic} pick={setTopic} /></div>
        <div data-form="" className="max-lg:-mx-2.5"><Enquiry full topic={topic} onTopic={setTopic} programme={q.get('programme')} /></div>
      </section>
      <section ref={s2} className="wrap space"><h2 className="t-l" data-lines="">What comes back.</h2>
        <ol className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3">{[['Today', 'You write', 'A line about your tennis is plenty. We will ask for the rest.'], ['Within two days', 'A coach replies', 'The coach who would work with you, by email or phone.'], ['That week if you can', 'An hour on court', 'You play, we watch, and you leave with one thing to change.']].map(([a, b, c]) => <li key={a}><span data-rule="" className="mb-7 block h-[3px] bg-royal" /><p className="t-lead text-royal" data-rise="">{a}</p><p className="t-m my-2" data-rise="">{b}</p><p className="t-lead max-w-[19em] text-slate" data-rise="">{c}</p></li>)}</ol></section>
      <section ref={s3} className="grid gap-2 lg:grid-cols-[790fr_602fr] lg:gap-4">
        <Pic n="terrace" pos={[.5, .5, 1]} drift={5} alt="Two courts beside the clubhouse terrace" sizes="(min-width:1024px) 56vw, 100vw" className="h-[340px] rounded-3xl! lg:h-[620px] lg:rounded-[32px]!" />
        <div className="card in flex flex-col justify-between gap-12 bg-navy pb-6 pt-10 text-white lg:pt-11"><div><h2 className="t-l" data-lines="">Or walk in.</h2><p className="t-lead mt-4 max-w-[20em]" data-rise="">There is usually someone hitting who will let you join.</p></div>
          <ul>{[['Location', '12 Baseline Road', 'Clubhouse entrance'], ['Clock', '6 am to 10 pm', 'Every day'], ['Sms', 'hello@teno.example', 'We answer within two days']].map(([i, a, b]) => <li key={a} data-rise="" className="flex items-center gap-5 border-t border-white/25 py-5"><Icon n={i} /><div><p className="t-xs">{a}</p><p className="t-body opacity-85">{b}</p></div></li>)}</ul></div>
      </section>
    </>
  )
}

/* Choose a box and the ball is hit into it. Boxes in percent of the court: x, y, width, height, landing spot. */
const WIDE = { Membership: [21.6, 0, 28.4, 50, 46, 17], 'Private coaching': [21.6, 50, 28.4, 50, 46, 66], 'A programme': [50, 0, 28.4, 50, 75, 17], 'Junior development': [50, 50, 28.4, 50, 75.5, 61], 'Something else': [78.4, 0, 21.6, 100, 96, 22] }
const TALL = { 'Something else': [0, 0, 100, 27, 91, 13], 'Junior development': [0, 27, 50, 38, 45, 34], 'A programme': [50, 27, 50, 38, 95, 34], Membership: [0, 65, 50, 35, 9, 92], 'Private coaching': [50, 65, 50, 35, 91, 92] }
function Target({ topic, pick }) {
  const box = useRef(null), ball = useRef(null), at = useRef(null), path = useRef(null), first = useRef(true), [wide, setWide] = useState(innerWidth >= 1024)
  const M = wide ? WIDE : TALL
  useEffect(() => { const m = matchMedia('(min-width:1024px)'), f = () => setWide(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  useLayoutEffect(() => {
    const el = box.current, W = el.offsetWidth, H = el.offsetHeight, c = M[topic], to = [c[4] / 100 * W, c[5] / 100 * H]
    const start = wide ? [.05 * W, .37 * H] : [.7 * W, 1.32 * H], opening = first.current; first.current = false
    if (opening) at.current = { x: start[0], y: start[1], r: 0 }
    const a = at.current, x0 = a.x, y0 = a.y, r0 = a.r, d = Math.hypot(to[0] - x0, to[1] - y0), lift = Math.min(H * .75, 50 + d * .3)
    const cx = (x0 + to[0]) / 2, cy = Math.min(y0, to[1]) - lift
    path.current.setAttribute('d', `M${x0} ${y0}Q${cx} ${cy} ${to[0]} ${to[1]}`)
    const put = () => gsap.set(ball.current, { x: a.x, y: a.y, rotation: a.r, scale: 1 + Math.sin(s.t * Math.PI) * .22 }), s = { t: 0 }
    if (isStill()) { a.x = to[0]; a.y = to[1]; s.t = 1; put(); return }
    put()
    const tl = gsap.timeline({ delay: opening ? .9 : 0 })
      .to(s, { t: 1, duration: opening ? 1.15 : .8, ease: 'sine.inOut', onUpdate() { const t = s.t, u = 1 - t; a.x = u * u * x0 + 2 * u * t * cx + t * t * to[0]; a.y = u * u * y0 + 2 * u * t * cy + t * t * to[1]; a.r = r0 + 420 * t; put() } }, 0)
      .fromTo(path.current, { opacity: 0 }, { opacity: 1, duration: .4 }, .1)
    return () => tl.kill()
  }, [topic, wide, M])
  return (
    <div className="max-lg:mx-auto max-lg:mb-14 max-lg:mt-9 max-lg:w-[84%]" data-now="">
      <div ref={box} className="relative h-[285px] w-full border-[3px] border-white max-lg:h-[270px]" role="group" aria-label="What is your enquiry about?">
        {Object.entries(M).map(([t, [x, y, w, h]]) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => pick(t)} style={{ left: x + '%', top: y + '%', width: w + '%', height: h + '%' }} className="group/c t-label absolute grid place-items-center border-[1.5px] border-white px-3 text-center">
          <i className={`absolute inset-0 transition-[background-color] duration-[450ms] ease-glide ${t === topic ? 'bg-white' : 'bg-navy/20 group-hover/c:bg-navy/40'}`} /><span className={`relative max-w-[7.5em] transition-colors duration-300 ${t === topic ? 'text-ink' : ''}`}>{t}</span></button>)}
        <i className="pointer-events-none absolute bg-navy max-lg:-inset-x-4 max-lg:top-[65%] max-lg:-mt-[3px] max-lg:h-1.5 lg:-inset-y-5 lg:left-1/2 lg:-ml-0.5 lg:w-[5px]" />
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true"><path ref={path} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="0 9" strokeLinecap="round" /></svg>
        <div ref={ball} className="pointer-events-none absolute left-0 top-0"><Ball size={96} className="-ml-[17px] -mt-[17px] w-[34px]" /></div>
      </div>
    </div>
  )
}
