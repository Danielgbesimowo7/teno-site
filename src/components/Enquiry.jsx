import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { gsap, isStill } from '../lib/motion'
import { isDemo, sendEnquiry } from '../lib/enquiry'
import { Ball, Btn, Icon } from './ui'
import { COACHES, PROGRAMMES, TOPICS } from '../lib/data'

const COUNT = ['', 'One field needs', 'Two fields need', 'Three fields need', 'Four fields need', 'Five fields need', 'Six fields need']
function Field({ id, label, error, children }) {
  return <div className="flex min-w-0 flex-col gap-2"><label htmlFor={id} className="t-label">{label}</label>{children}<div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-glide ${error ? 'grid-rows-[1fr]' : '-mt-2 grid-rows-[0fr] opacity-0'}`}><p id={id + '-e'} className="t-small overflow-hidden text-alert">{error?.message || '\u00a0'}</p></div></div>
}
const Select = ({ children, reg, ...p }) => <div className="relative"><select className="field pr-11!" {...reg} {...p}>{children}</select><Icon n="ArrowDown2" size={20} className="pointer-events-none absolute right-4 top-[18px]" /></div>

/* One form, used on Contact and Membership. `topic` and `onTopic` keep it in step with the page around it. */
export default function Enquiry({ topic, onTopic, programme, plan, full, top }) {
  const { register, handleSubmit, setValue, watch, formState: { errors, submitCount } } = useForm({ defaultValues: { topic, programme: programme || '' }, shouldFocusError: false })
  const [state, setState] = useState('idle'), [sent, setSent] = useState(null), box = useRef(null), about = watch('topic'), form = useRef(null)
  useEffect(() => { if (topic) setValue('topic', topic) }, [topic, setValue])
  useEffect(() => { setValue('programme', programme || '') }, [programme, setValue])
  const n = Object.keys(errors).length, bad = submitCount > 0 && n > 0, busy = state === 'sending'
  const a = (id, extra) => ({ id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? id + '-e' : undefined, ...extra })

  const go = async v => {
    setState('sending')
    try {
      await sendEnquiry({ ...v, ...(plan && { membership: plan.name }) })
      const pr = PROGRAMMES.find(p => p.slug === v.programme), slug = v.topic === 'Junior development' ? 'elena-ruiz' : v.topic === 'Private coaching' ? 'idris-kane' : v.topic === 'A programme' ? pr?.coach : null
      setSent({ email: v.email, coach: COACHES.find(c => c.slug === slug) }); setState('sent')
    } catch { setState('failed'); form.current.querySelector('[data-note]')?.focus() }
  }
  const miss = e => { const f = ['name', 'email', 'phone', 'topic', 'message'].find(k => e[k]); document.getElementById(f)?.focus({ preventScroll: false }) }
  const note = bad ? [`${COUNT[n]} another look.`, `We have marked ${n > 1 ? 'them' : 'it'} below.`] : state === 'failed' ? ['That did not go through.', 'Everything you wrote is still here. Check your connection and send it again.'] : null

  const name = <Field key="n" id="name" label="Full name" error={errors.name}><input className="field" autoComplete="name" placeholder="Your name" {...a('name')} {...register('name', { validate: v => v.trim().length > 1 || 'Add your full name.' })} /></Field>
  const mail = <Field key="e" id="email" label="Email address" error={errors.email}><input className="field" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" {...a('email')} {...register('email', { validate: v => !v.trim() ? 'Add your email address.' : !/^\S+@\S+$/.test(v.trim()) ? 'Check this address. It needs an @.' : /\.\S{2,}$/.test(v.trim().split('@')[1]) || 'Add the ending, such as .com.' })} /></Field>
  const tel = <Field key="p" id="phone" label="Phone number" error={errors.phone}><input className="field" type="tel" autoComplete="tel" placeholder="Include country code" {...a('phone')} {...register('phone', { validate: v => v.replace(/\D/g, '').length > 6 || 'Add a phone number we can reach.' })} /></Field>
  const sel = <Field key="t" id="topic" label="Enquiry about"><Select {...a('topic')} reg={register('topic', { onChange: e => onTopic?.(e.target.value) })}>{TOPICS.map(t => <option key={t}>{t}</option>)}</Select></Field>
  return (
    <div ref={box} className="relative w-full overflow-hidden rounded-[22px] bg-white text-ink lg:rounded-[28px]">
      <form ref={form} noValidate onSubmit={handleSubmit(go, miss)} inert={state === 'sent' || undefined} aria-busy={busy} className="flex flex-col gap-5 p-5 lg:p-9">
        {isDemo && <p className="t-small rounded-[16px] bg-ice px-5 py-4"><b className="t-label block">This form is a demo.</b>Try it freely. Nothing you type is sent or saved.</p>}
        {top}
        <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-glide ${note ? 'grid-rows-[1fr]' : '-mb-5 grid-rows-[0fr] opacity-0'}`} aria-live="polite"><div className="overflow-hidden"><div data-note="" tabIndex={-1} className="rounded-[16px] bg-alert/8 px-5 py-4 outline-none">{note && <><p className="t-label text-alert">{note[0]}</p><p className="t-small">{note[1]}</p></>}</div></div></div>
        <fieldset disabled={busy} className={`flex min-w-0 flex-col gap-5 transition-opacity duration-300 ${busy ? 'opacity-45' : ''}`}>
          <div className="grid items-start gap-5 sm:grid-cols-2 sm:gap-4 sm:gap-y-5 lg:max-xl:grid-cols-1">{full ? [name, mail, tel, sel] : [name, tel, mail, sel]}</div>
          {full && <Field id="programme" label="Preferred programme"><Select id="programme" reg={register('programme')}><option value="">Choose one, or leave it to us</option>{PROGRAMMES.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}</Select></Field>}
          <Field id="message" label={full ? 'Your message' : 'Tell us how you play'} error={errors.message}><textarea className="field h-28 resize-none" placeholder={full ? 'Who is playing, how they play now, what they want next' : 'Your level, your week, what you want next'} {...a('message')} {...register('message', { validate: v => v.trim().length > 4 || 'Add a line about your tennis.' })} /></Field>
        </fieldset>
        <div className="flex min-h-[52px] flex-col justify-between gap-5 sm:flex-row sm:items-center">
          {busy ? <Bouncing /> : <p className="t-small text-slate">{full ? 'Every field is required except programme.' : 'Every field is required.'}</p>}
          <Btn type="submit" kind={busy ? 'navy' : 'lime'} arrow={!busy} disabled={busy} className={busy ? 'max-sm:w-full max-sm:justify-center!' : 'max-sm:w-full'}>{busy ? 'Sending' : state === 'failed' ? 'Send again' : 'Send enquiry'}</Btn>
        </div>
      </form>
      {sent && <Sent sent={sent} />}
    </div>
  )
}
function Bouncing() {
  const r = useRef(null)
  useEffect(() => {
    if (isStill()) return
    const c = gsap.context(() => {
      gsap.to('[data-b]', { x: () => r.current.offsetWidth - 22, duration: 2.6, ease: 'power1.out' }); gsap.to('[data-l]', { scaleX: 1, duration: 2.6, ease: 'power1.out' })
      gsap.to('[data-b] img', { y: -26, duration: .32, ease: 'power2.out', yoyo: true, repeat: -1 })
    }, r)
    return () => c.revert()
  }, [])
  return <div ref={r} className="relative h-9 max-w-[330px] flex-1" role="status"><span className="sr-only">Sending your enquiry</span><i className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-mist" /><i data-l="" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 rounded-full bg-royal" /><span data-b="" className="absolute bottom-1 left-0"><Ball size={96} className="w-[22px]" /></span></div>
}
function Sent({ sent }) {
  const r = useRef(null), { coach: c, email } = sent
  useEffect(() => {
    r.current.focus({ preventScroll: true })
    if (isStill()) return
    const x = gsap.context(() => {
      gsap.timeline().from(r.current, { yPercent: 101, duration: .95 }, 0).from('[data-up]', { yPercent: 110, duration: 1.1 }, .3).from('[data-line]', { scaleX: 0, transformOrigin: '0 0', duration: 1 }, .35)
        .from('[data-b]', { y: -420, duration: 1.4, ease: 'bounce.out' }, .5).from('[data-b]', { x: -220, rotation: -500, duration: 1.6, ease: 'power2.out' }, .5).from('[data-hit]', { scaleX: 0, duration: .5 }, 1).from('[data-in]', { y: 22, opacity: 0, stagger: .08 }, .8)
    }, r)
    return () => x.revert()
  }, [])
  return (
    <div ref={r} tabIndex={-1} role="status" className="on-blue absolute inset-0 bg-navy text-white flex flex-col justify-between p-6 outline-none lg:p-9">
      <p className="t-xl overflow-hidden pb-[.15em]"><span data-up="" className="block">It's in.</span></p>
      <div><div className="relative -mx-6 h-2 lg:-mx-9"><i data-line="" className="absolute inset-0 bg-white" /><i data-hit="" className="absolute right-[calc(20%+12px)] top-0 h-2.5 w-[72px] rounded-full bg-electric" /><Ball data-b="" className="absolute bottom-1.5 right-[20%] w-24" /></div>
        <p data-in="" className="t-lead mb-8 mt-10 max-w-[20em] wrap-anywhere">{isDemo ? `This is a demo, so nothing was sent. In a real club, ${c ? c.first : 'a coach'} would reply to ${email} within two days.` : `${c ? c.first : 'A coach'} will reply to ${email} within two days.`}</p><div data-in="">{c ? <Btn to={'/coaches/' + c.slug} kind="white">Read about {c.first}</Btn> : <Btn to="/coaches" kind="white">Meet the coaches</Btn>}</div></div>
    </div>
  )
}
