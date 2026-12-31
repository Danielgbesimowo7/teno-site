import { Fragment, useLayoutEffect, useRef } from 'react'
import { fit, photos } from '../lib/photo'
import Icon from './icons'
import { Go } from '../lib/go'

export { Icon, Go }
const Arr = ({ n = 'ArrowRight' }) => <span className="arr"><Icon n={n} size={20} /><Icon n={n} size={20} /></span>

export function Btn({ to, kind = 'navy', children, arrow = true, className = '', ...p }) {
  const c = `btn btn-${kind} ${className}`
  const inner = <>{children}{arrow && <Arr />}</>
  return to ? <Go to={to} className={c} {...p}>{inner}</Go> : <button type="button" className={c} {...p}>{inner}</button>
}
export const Disc = ({ className = '' }) => <span className={`disc ${className}`}><Arr /></span>

/* A photo is cropped and zoomed inside its box, so the width it is really drawn at is only known on the page.
   Each one measures itself and asks for a file with enough pixels to stay sharp. */
function useSharp(n, pos, m) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const img = ref.current, f = photos[n]
    const ask = () => fit(img, n, Math.max(img.offsetWidth, img.offsetHeight * f.w / f.h) * Math.max(1, (matchMedia('(min-width: 1024px)').matches ? pos : m)[2] ?? 1))
    // watch the frame, not only the window: some frames get their size later, from an animation
    ask(); const ro = new ResizeObserver(ask); ro.observe(img)
    return () => ro.disconnect()
  }, [n])
  return ref
}

/* A picture outside a frame: AVIF first, WebP for a browser that cannot show it. */
export const Shot = ({ src, srcSet, alt = '', ...p }) => <img {...p} alt={alt} draggable={false} srcSet={srcSet} src={src} onError={e => { const i = e.currentTarget; if (i.dataset.old) return; i.dataset.old = 1; i.removeAttribute('srcset'); i.src = src.replace('.avif', '.webp') }} />

/* pos = [x, y, zoom] from the Figma crop; pm is the phone crop when it differs */
export function Pic({ n, alt = '', pos = [.5, .5, 1], pm, sizes, className = '', reveal = true, eager, drift, children, ...p }) {
  const f = photos[n], m = pm || pos, at = v => `${v[0] * 100}% ${v[1] * 100}%`, img = useSharp(n, pos, m)
  return (
    <div className={`pic ${className}`} data-photo={reveal ? '' : undefined} {...p}>
      <div className="pic-in" style={{ background: f.c }}>
        <div className="absolute inset-x-0" style={drift ? { top: `-${drift}%`, bottom: `-${drift}%` } : { top: 0, bottom: 0 }} data-drift={drift ? drift / (1 + drift / 50) : undefined}>
          <img key={n} ref={img} width={f.w} height={f.h}
            alt={alt} decoding="async" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} draggable={false}
            style={{ '--t': `url(data:image/webp;base64,${f.t})`, '--p': at(pos), '--z': pos[2] ?? 1, '--pm': at(m), '--zm': m[2] ?? 1 }} />
        </div>
      </div>
      {children}
    </div>
  )
}
export function Ball({ className = '', size = 240, ...p }) {
  return <img src={`/img/ball-${size}.webp`} alt="" draggable={false} className={`ball ${className}`} {...p} />
}
export function Logo({ className, dot = '#D5F044', parts }) {
  return (
    <svg className={className} viewBox="0 0 248 72" fill="currentColor" role="img" aria-label="Teno">
      <rect data-bar="" width="217.3" height="9" rx="4.5" />
      <path data-l="" d="M29 0c2.485 0 4.5 2.015 4.5 4.5v62.4a4.5 4.5 0 0 1-9 0V4.5C24.5 2.015 26.515 0 29 0Z" />
      <path data-l="" fillRule="evenodd" d="M56.826 19.92A27.4 27.4 0 0 1 97.3 44a4.5 4.5 0 0 1-4.5 4.5H52.06a18.4 18.4 0 0 0 31.076 8.281 4.5 4.5 0 0 1 6.474 6.252A27.4 27.4 0 1 1 56.826 19.92Zm16.585 6.017A18.4 18.4 0 0 0 52.06 39.5h35.68a18.4 18.4 0 0 0-14.329-13.563Z" />
      <path data-l="" d="M130.399 16.6a22.1 22.1 0 0 1 22.101 22.1v28.2a4.5 4.5 0 0 1-9 0V38.7a13.1 13.1 0 0 0-26.2 0v28.2a4.5 4.5 0 0 1-9 0V21.1a4.5 4.5 0 0 1 8.994-.195A22.1 22.1 0 0 1 130.4 16.6Z" />
      <path data-l="" fillRule="evenodd" d="M189.9 16.6a27.4 27.4 0 1 1 0 54.8 27.4 27.4 0 0 1 0-54.8Zm0 9a18.4 18.4 0 1 0 0 36.8 18.4 18.4 0 0 0 0-36.8Z" />
      <circle data-dot="" cx="238.84" cy="9" r="9" fill={dot} />
    </svg>
  )
}
/* Line breaks written as \n in the content: kept on large screens, free to wrap on small ones */
export const Br = ({ t, on = 'lg:block' }) => t.split('\n').map((l, i) => <Fragment key={i}>{i > 0 && ' '}<span className={on}>{l}</span></Fragment>)
/* Heading row: big title, short text or a button opposite */
export function Head({ title, text, children, light }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
      <h2 className="t-l lg:flex-none lg:max-w-[70%]" data-lines=""><Br t={title} /></h2>
      {text && <p className={`t-lead max-w-[21em] ${light ? '' : 'text-slate'}`} data-rise="">{text}</p>}
      {children && <div className="flex-none" data-rise="">{children}</div>}
    </div>
  )
}
export const Crumbs = ({ to, a, b }) => (
  <nav aria-label="Breadcrumb" className="t-label flex gap-2" data-now=""><Go to={to} className="link opacity-90">{a}</Go><span className="opacity-60">/</span><span aria-current="page">{b}</span></nav>
)
