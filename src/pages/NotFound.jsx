import { useRef } from 'react'
import { gsap, useMotion } from '../lib/motion'
import { Ball, Btn } from '../components/ui'
import { useTitle } from '../lib/title'
export default function NotFound() {
  const r = useRef(null); useTitle('Out')
  useMotion(r, ({ one }) => { gsap.from(one('[data-b]'), { x: -500, y: -300, rotation: -400, duration: 1.4, ease: 'bounce.out' }) })
  return (
    <section ref={r} className="card in surface on-blue flex min-h-[86svh] flex-col justify-end pb-10">
      <div className="absolute inset-x-0 top-1/2 h-1.5 bg-white" /><Ball data-b="" className="absolute right-[16%] top-1/2 mt-6 w-16" />
      <h1 className="t-hero" data-lines="now">Out.</h1><p className="t-lead mb-8 mt-4" data-now="">That page landed over the line.</p><div data-now=""><Btn to="/" kind="lime">Back to the club</Btn></div>
    </section>
  )
}
