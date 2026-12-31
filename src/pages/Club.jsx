import { useRef } from 'react'
import { glideToEl, gsap, useMotion } from '../lib/motion'
import { Ball, Btn, Head, Pic } from '../components/ui'
import { useTitle } from '../lib/title'

export default function Club() {
  useTitle('The Club')
  return <><Hero /><Story /><Day /><Plan /><How /><Call /></>
}

function Hero() {
  const r = useRef(null)
  useMotion(r, ({ one }) => {
    gsap.from(one('[data-bg]'), { scale: 1.14, duration: 2.4 })
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: r.current, start: 'top top', end: 'bottom top', scrub: true } }).to(one('[data-deep]'), { yPercent: 9 }, 0).to(one('h1'), { yPercent: 30 }, 0)
  })
  return (
    <section ref={r} className="card on-blue h-[calc(100svh-16px)] max-h-[1040px] min-h-[620px] bg-navy text-white">
      <div data-deep="" className="absolute inset-0 -z-10"><div data-bg="" className="absolute inset-0"><Pic n="arrive" pos={[.5, .52, 1]} pm={[.36, .98, 1.15]} reveal={false} eager alt="A player walking onto a dark blue court" className="flat h-full" /></div></div>
      <div className="absolute inset-x-0 top-0 -z-10 h-2/5 bg-linear-to-b from-royal/80 to-transparent" /><div className="shade -z-10 h-2/5" />
      <h1 className="t-hero in pt-[84px] lg:pt-[110px] lg:text-[min(11vw,19svh,200px)]!" data-lines="now">Beyond the baseline.</h1>
      <div className="absolute inset-x-5 bottom-5 flex flex-col gap-5 lg:inset-x-12 lg:bottom-12 lg:flex-row lg:items-end lg:justify-between">
        <p className="t-lead max-w-[23em]" data-now="">Teno is six courts, an indoor hall and a track, run by coaches who care what happens after the first ball.</p>
        <div data-now=""><Btn kind="lime" className="w-full lg:w-auto" onClick={() => glideToEl(document.getElementById('plan'), -40)}>See the club from above</Btn></div>
      </div>
    </section>
  )
}
function Story() {
  const r = useRef(null); useMotion(r)
  return (
    <section ref={r} className="wrap space">
      <div className="grid gap-8 lg:grid-cols-[760fr_440fr] lg:justify-between lg:gap-20">
        <h2 className="t-l" data-lines="">Most players stop at the baseline. We built a club for the ones who keep going.</h2>
        <div className="t-lead flex flex-col gap-5 text-slate"><p data-rise="">Tennis is taught from the back of the court: hold your ground, get it back, wait. It is a good place to learn and a hard place to win from.</p><p data-rise="">So we coach what comes next. When to step in, when to hold, and how to do either one at five all.</p></div>
      </div>
      <div className="mt-12 grid gap-5 max-lg:grid-cols-[1fr_.62fr] lg:mt-24 lg:grid-cols-[560fr_780fr]">
        <Pic n="dusk" pos={[.6, .5, 1]} pm={[.6, .5, 1]} drift={5} alt="A player looking up at the ball, about to serve in the evening" sizes="(min-width:1024px) 40vw, 60vw" className="h-[270px] max-lg:order-2 max-lg:-mt-14 max-lg:border-8 max-lg:border-warm max-lg:rounded-[28px]! lg:row-span-2 lg:h-auto lg:min-h-[640px]" />
        <Pic n="rest" pos={[.5, .5, 1]} pm={[.5, .35, 1]} drift={5} alt="A player resting by the net between sets" sizes="(min-width:1024px) 56vw, 80vw" className="h-[340px] max-lg:col-span-2 max-lg:ml-[14%] lg:h-[560px]" />
        <p className="t-s max-w-[21em] max-lg:order-3 lg:pt-6" data-rise=""><span className="max-lg:hidden">Nobody here is just passing through. Coaches stay for the last set, and players stay for each other's.</span><span className="lg:hidden">Players stay for each other's last set.</span></p>
      </div>
    </section>
  )
}

const HOURS = [
  ['6 am', 'Doors open', 'The first runners have the track to themselves.', 'run', [.31, .13, 1.35], 80, 'A runner on the track'],
  ['9 am', 'Private hours', 'One coach, one basket of balls, one shot.', 'lesson', [.87, 1, 1.25], 20, 'A coach guiding a player through a stroke'],
  ['1 pm', 'Open sessions', 'Club players find a game and a rival.', 'onepm', [1, .34, 1.15], 0, 'A player mid match'],
  ['4 pm', 'School is out', 'Juniors take over the courts.', 'kids', [.5, .91, 1.1], 20, 'Two juniors at the net'],
  ['9 pm', 'Under lights', 'Squads finish the day with match play.', 'night', [.82, .72, 1.3], 80, 'A player under floodlights'],
]
/* Sunrise to floodlights: your scroll is the clock and the ball is the sun. */
function Day() {
  const r = useRef(null)
  useMotion(r, ({ one, q, desk }) => {
    const ball = one(desk ? '[data-sun]' : '[data-fall]'), cards = q('[data-hour]'), pics = q('[data-lift]'), s = { p: 0 }
    let W, H; const size = () => { W = r.current.offsetWidth; H = ball.parentElement.offsetHeight }
    const put = () => {
      if (desk) {
        const x = s.p * W; gsap.set(ball, { x, y: 232 + 255 * Math.pow(2 * s.p - 1, 2), rotation: s.p * 900 })
        cards.forEach((c, i) => { const d = Math.max(0, 1 - Math.abs(s.p - (.12 + i * .19)) / .16); pics[i].style.transform = `translate3d(0,${-22 * d * d * (3 - 2 * d)}px,0)` })
      } else gsap.set(ball, { y: s.p * H, rotation: s.p * 1200 })
    }
    size(); put(); addEventListener('resize', size)
    gsap.to(s, { p: 1, ease: 'none', onUpdate: put, scrollTrigger: { trigger: r.current, start: desk ? 'top 45%' : 'top 40%', end: desk ? 'bottom 75%' : 'bottom 65%', scrub: .5, onRefresh: () => { size(); put() } } })
    return () => { removeEventListener('resize', size); pics.forEach(p => { p.style.transform = '' }) }
  })
  return (
    <section ref={r} className="card bg-[linear-gradient(180deg,#e8f1ff_0,#dbe9ff_22%,#3987ff_45%,#1457d9_62%,#071b35_100%)] lg:h-[1000px] lg:bg-[linear-gradient(90deg,#e8f1ff_0,#d3e5ff_33%,#3987ff_45%,#1457d9_68%,#071b35_100%)]">
      <div className="in flex flex-col gap-4 pt-10 lg:flex-row lg:justify-between lg:pt-[52px]"><h2 className="t-l" data-lines="">One day<br />at Teno.</h2><p className="t-lead max-w-[17em] lg:text-right lg:text-white" data-rise="">Open from six in the morning to ten at night, every day.</p></div>
      <svg className="absolute inset-x-0 top-[232px] h-[255px] w-full overflow-visible max-lg:hidden" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dl"><stop offset=".3" stopColor="#1457d9" /><stop offset=".42" stopColor="#fff" /></linearGradient></defs><path d="M0 100Q50 -100 100 100" fill="none" stroke="url(#dl)" strokeWidth="2.5" strokeDasharray="0 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
      <div className="absolute left-0 top-0 z-10 max-lg:hidden"><Ball data-sun="" className="-ml-[29px] -mt-[29px] w-[58px]" /></div>
      <div className="relative pb-10 pt-10 lg:static lg:p-0">
        <div className="absolute inset-y-10 left-1/2 z-10 lg:hidden"><svg className="absolute -left-px h-full w-0.5" aria-hidden="true"><line x1="1" x2="1" y2="100%" stroke="#fff" strokeWidth="2.5" strokeDasharray="0 9" strokeLinecap="round" /></svg><div className="absolute -left-5 -top-5"><Ball data-fall="" size={96} className="w-10" /></div></div>
        <ol className="in flex flex-col gap-12 lg:absolute lg:inset-x-0 lg:top-[372px] lg:grid lg:grid-cols-5 lg:gap-[18px]">
          {HOURS.map((h, i) => (
            <li key={h[0]} data-hour="" style={{ '--t': h[5] + 'px' }} className={`grid grid-cols-2 items-center gap-12 lg:block lg:translate-y-(--t) ${i > 1 ? 'text-white' : ''} ${i === 1 ? '' : ''}`}>
              <div data-lift="" className={i % 2 ? 'max-lg:order-2' : ''}><Pic n={h[3]} pos={h[4]} sizes="(min-width:1024px) 20vw, 42vw" alt={h[6]} className="h-[210px] lg:h-[290px]" /></div>
              <div data-rise="" className="lg:mt-5"><p className="t-m">{h[0]}</p><p className="t-label mt-1">{h[1]}</p><p className="t-small mt-1 max-w-[16em]">{h[2]}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const CourtG = ({ x, y, w, h, dim }) => {
  const a = w * .17, b = h * .115, W = w - 2 * a, H = h - 2 * b, i = W * .12
  return <g data-c="" stroke="#fff" strokeWidth="1.6" fill="none"><rect x={x} y={y} width={w} height={h} rx="10" fill={dim ? '#8fb2f0' : '#1457d9'} stroke="none" /><rect x={x + a} y={y + b} width={W} height={H} fill={dim ? '#a9c8ff' : '#3987ff'} /><path d={`M${x + a + i} ${y + b}v${H}M${x + a + W - i} ${y + b}v${H}M${x + a + i} ${y + b + H * .24}h${W - 2 * i}M${x + a + i} ${y + b + H * .76}h${W - 2 * i}M${x + w / 2} ${y + b + H * .24}v${H * .52}`} /><path d={`M${x + a - 8} ${y + h / 2}h${W + 16}`} stroke="#071b35" strokeWidth="2.4" />{dim && <path d={[.14, .28, .42, .58, .72, .86].map(k => `M${x} ${y + h * k}h${w}`).join('')} strokeWidth="1.2" opacity=".8" />}</g>
}
const Tag = ({ x, y, w, children }) => <g data-tag=""><rect x={x - w / 2} y={y - 20} width={w} height="40" rx="20" fill="#fff" /><text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="600" fill="#171b22">{children}</text></g>
const Track = ({ x, y, w, h, r }) => <g data-c=""><rect x={x} y={y} width={w} height={h} rx={r} fill="#1457d9" /><rect x={x + r * .34} y={y + r * .34} width={w - r * .68} height={h - r * .68} rx={r * .66} fill="#fff" />{[.07, .14, .21, .28].map(k => <rect data-lane="" key={k} x={x + r * k} y={y + r * k} width={w - 2 * r * k} height={h - 2 * r * k} rx={r * (1 - k)} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" />)}</g>
function Plan() {
  const r = useRef(null)
  useMotion(r, ({ one, q, desk }) => {
    const svg = one(desk ? '[data-wide]' : '[data-tall]'), k = s => svg.querySelectorAll(s), st = { trigger: svg, start: 'top 72%', once: true }
    gsap.timeline({ scrollTrigger: st })
      .from(k('[data-c]'), { scale: .86, opacity: 0, transformOrigin: '50% 50%', duration: 1, stagger: .08 }, 0)
      .from(k('[data-lane]'), { drawSVG: '0%', duration: 1.8, stagger: .08, ease: 'both' }, .2)
      .from(k('[data-tag]'), { y: 16, opacity: 0, duration: .8, stagger: .08 }, .7)
      .from(k('[data-tree]'), { scale: 0, transformOrigin: '50% 50%', duration: .8, stagger: .03 }, .4)
    // A walk round the club, at your pace.
    const way = k('[data-way]')[0], b = k('[data-b]')[0]
    gsap.to(b, { motionPath: { path: way, align: way, alignOrigin: [.5, .5] }, rotation: 720, ease: 'none', scrollTrigger: { trigger: svg, start: 'top 55%', end: 'bottom 60%', scrub: .6 } })
  })
  const trees = (l) => l.map(([x, y, s, c], i) => <circle data-tree="" key={i} cx={x} cy={y} r={s} fill={c ? '#a9c8ff' : '#dce3ec'} />)
  return (
    <section ref={r} id="plan" className="wrap space">
      <Head title={'The whole club,\nfrom above.'} text="Everything is a two minute walk from everything else, so a session never loses its rhythm." />
      <svg data-wide="" viewBox="0 0 1360 900" className="mt-14 w-full rounded-[28px] bg-ice max-lg:hidden" role="img" aria-label="Plan of the club: conditioning track, four open hard courts, two covered courts, indoor hall and clubhouse">
        <path d="M456 0v864M904 0v715M456 715H1360" stroke="#fff" strokeWidth="21" /><rect y="864" width="1360" height="36" fill="#071b35" /><path d="M0 882H1360" stroke="#5c6675" strokeWidth="2" strokeDasharray="20 18" />
        {trees([[45, 40, 22, 1], [421, 40, 17], [44, 800, 25], [88, 816, 18, 1], [403, 812, 23], [425, 757, 15], [1333, 34, 15], [1333, 706, 17], [948, 780, 29], [1006, 788, 22, 1], [1065, 775, 27, 1], [1129, 790, 19], [1198, 779, 28, 1], [1262, 788, 23], [1325, 773, 25]])}
        <Track x={57} y={60} w={340} h={714} r={170} />
        <CourtG x={505} y={60} w={175} h={295} /><CourtG x={697} y={60} w={175} h={295} /><CourtG x={505} y={376} w={175} h={295} /><CourtG x={697} y={376} w={175} h={295} /><CourtG x={936} y={60} w={176} h={295} dim /><CourtG x={1128} y={60} w={177} h={295} dim />
        <g data-c=""><rect x="936" y="376" width="369" height="295" rx="10" fill="#071b35" /><path d="M977 376v295M1018 376v295M1059 376v295M1100 376v295M1141 376v295M1182 376v295M1223 376v295M1264 376v295" stroke="#fff" opacity=".18" /><path d="M936 523h369" stroke="#fff" opacity=".6" /></g>
        <g data-c=""><rect x="505" y="752" width="367" height="86" rx="12" fill="#fff" /><text x="688" y="801" textAnchor="middle" fontSize="16" fontWeight="600" fill="#171b22">Clubhouse, 12 Baseline Road</text></g>
        <text data-tag="" textAnchor="middle" fill="#171b22"><tspan x="227" y="378" fontSize="32" fontWeight="500">Conditioning</tspan><tspan x="227" y="416" fontSize="32" fontWeight="500">track</tspan><tspan x="227" y="453" fontSize="16" fontWeight="500" fill="#5c6675">Strength, speed</tspan><tspan x="227" y="476" fontSize="16" fontWeight="500" fill="#5c6675">and warm-up</tspan></text>
        <Tag x={688} y={365} w={186}>Four open hard courts</Tag><Tag x={1120} y={207} w={172}>Two covered courts</Tag><Tag x={1120} y={523} w={108}>Indoor hall</Tag>
        <path data-way="" d="M688 740V715H470Q456 715 456 700V440Q456 420 440 420Q420 420 420 400V60Q420 30 456 30Q490 30 688 30H890Q904 30 904 50V350Q904 365 930 365H1330Q1335 365 1335 390V690Q1335 715 1310 715H904" fill="none" /><image data-b="" href="/img/ball-96.webp" width="32" height="32" />
      </svg>
      <svg data-tall="" viewBox="0 0 350 790" className="mt-9 w-full rounded-[20px] bg-ice lg:hidden" role="img" aria-label="Plan of the club: conditioning track, four open courts, two covered courts, indoor hall and clubhouse">
        <path d="M0 211H350M0 576H350" stroke="#fff" strokeWidth="12" /><rect y="754" width="350" height="36" fill="#071b35" /><path d="M0 772H350" stroke="#5c6675" strokeWidth="2" strokeDasharray="12 10" />
        <Track x={20} y={20} w={310} h={168} r={84} /><text data-tag="" x="175" y="109" textAnchor="middle" fontSize="16" fontWeight="600" fill="#171b22">Conditioning track</text>
        <CourtG x={20} y={234} w={96} h={158} /><CourtG x={122} y={234} w={96} h={158} /><CourtG x={20} y={398} w={96} h={158} /><CourtG x={122} y={398} w={96} h={158} /><CourtG x={234} y={234} w={96} h={158} dim /><CourtG x={234} y={398} w={96} h={158} dim />
        <g data-c=""><rect x="20" y="598" width="198" height="130" rx="10" fill="#071b35" /><path d="M48 598v130M76 598v130M104 598v130M132 598v130M160 598v130M188 598v130" stroke="#fff" opacity=".18" /></g>
        <g data-c=""><rect x="234" y="598" width="96" height="130" rx="10" fill="#fff" /><text textAnchor="middle" fontSize="15" fontWeight="600" fill="#171b22"><tspan x="282" y="660">Club</tspan><tspan x="282" y="680">house</tspan></text></g>
        <Tag x={119} y={395} w={100}>Four open</Tag><Tag x={282} y={395} w={116}>Two covered</Tag><Tag x={119} y={663} w={104}>Indoor hall</Tag>
        <path data-way="" d="M282 590Q282 576 268 576H226V211H340V20Q340 10 330 10H20Q10 10 10 20V211H226V576H119" fill="none" /><image data-b="" href="/img/ball-96.webp" width="22" height="22" />
      </svg>
    </section>
  )
}

function How() {
  const r = useRef(null)
  useMotion(r, ({ q }) => q('[data-rule]'))
  return (
    <section ref={r} className="card on-blue bg-navy text-white lg:h-[900px]">
      <Pic n="ready" pos={[.5, .4, 1]} pm={[.5, .15, 1]} drift={4} alt="A player seen from behind, racket raised and ready" sizes="(min-width:1024px) 46vw, 100vw" className="flat h-[460px] lg:absolute! lg:inset-y-0 lg:right-0 lg:h-full lg:w-[44%]"><div className="absolute inset-0 max-lg:bg-linear-to-t max-lg:from-navy max-lg:to-transparent max-lg:to-60% lg:bg-linear-to-r lg:from-navy lg:to-transparent lg:to-40%" /></Pic>
      <div className="in relative max-lg:-mt-24 max-lg:pb-10 lg:flex lg:h-full lg:w-[60%] lg:flex-col lg:justify-between lg:py-13">
        <h2 className="t-l max-w-[9.5em]" data-lines="">We change one thing at a time.</h2>
        <ol className="max-lg:mt-8 lg:w-[640px] lg:max-w-full">{[['Watch first', 'A coach sees you play before saying a word about your technique.'], ['Pick the one thing', 'You leave with a single change to work on, written down.'], ['Test it under pressure', 'If it holds at break point, it is yours. If not, we go again.']].map(([a, b]) => <li key={a} className="relative py-6 lg:h-[176px] lg:py-8"><span data-rule="" className="absolute inset-x-0 top-0 h-px bg-white/30" /><div data-rise=""><p className="t-m">{a}</p><p className="t-lead mt-2 opacity-90">{b}</p></div></li>)}</ol>
      </div>
    </section>
  )
}
function Call() {
  const r = useRef(null); useMotion(r)
  return (
    <section ref={r} className="card on-blue bg-royal text-white">
      <Pic n="net" reveal={false} drift={9} alt="The net on a blue court" className="flat absolute! inset-0" /><div className="shade h-2/3" />
      <div className="in relative flex min-h-[560px] flex-col justify-end gap-8 pb-5 lg:min-h-[760px] lg:flex-row lg:items-end lg:justify-between lg:pb-12"><h2 className="t-xl lg:flex-1" data-lines="">There is a side<br />of the net for you.</h2><div data-rise=""><Btn to="/membership" kind="lime" className="w-full lg:w-auto">See memberships</Btn></div></div>
    </section>
  )
}
