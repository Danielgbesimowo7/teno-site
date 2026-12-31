import photos from './photos.json'

export { photos }
let old = false // turns on in a browser that cannot show AVIF
// Past two pixels per point nobody can see a difference in a photo, but the file doubles.
const density = () => Math.min(devicePixelRatio || 1, 2)
const best = (n, css) => {
  const need = css * density() * .92, early = window.__early?.[n] // already on its way, asked for by the page itself
  return early >= need * .9 ? early : photos[n].s.find(s => s >= need) ?? photos[n].s.at(-1)
}
const file = (n, s) => `/img/${n}-${s}.${old ? 'webp' : 'avif'}`

// Gives a photo enough pixels for the width it is drawn at. A larger one only takes over once it is ready.
export function fit(img, n, css) {
  const s = best(n, css), had = +img.dataset.s || 0
  if (!css || s <= had) return
  img.dataset.s = s; img.dataset.n = n
  img.onerror = () => { if (!img.src.endsWith('.avif')) return; old = true; img.src = file(n, img.dataset.s) }
  if (!had) { img.src = file(n, s); return }
  const next = new Image(); next.src = file(n, s)
  next.decode().catch(() => {}).then(() => { if (+img.dataset.s === s) img.src = file(n, s) })
}
export function warmPhoto(n, css) { const i = new Image(); i.src = file(n, best(n, css)); return i.decode() }

// Once the opening is in, the photos further down load quietly, so they are there before anyone scrolls to them.
export function loadAhead() {
  if (navigator.connection?.saveData) return
  const first = document.readyState !== 'complete'
  let on = true
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const run = async () => {
    await wait(first ? 300 : 1400) // after a page change, let the travelling photo land first
    const list = [...document.querySelectorAll('main img[loading=lazy]')].filter(i => i.offsetWidth)
    const one = async () => {
      for (let i; on && (i = list.shift());) {
        i.loading = 'eager'
        if (!i.complete) await Promise.race([new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }) }), wait(6000)])
      }
    }
    one(); one(); one()
  }
  if (!first) run(); else addEventListener('load', run, { once: true })
  return () => { on = false }
}
