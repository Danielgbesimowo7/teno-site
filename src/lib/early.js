/* Runs while the site is built. It writes a few lines into index.html that ask for a page's opening photo at once,
   instead of after the code has loaded. Shapes: how large the photo is drawn, as [width, height]. */
import { COACHES, PROGRAMMES } from './data.js'

const table = photos => {
  const row = (n, shape, z, zm) => [n, photos[n].w / photos[n].h, photos[n].s, shape, z ?? 1, zm ?? z ?? 1], t = { '/club': [row('arrive', 'full', 1, 1.15)] }
  t['/coaches'] = COACHES.map((c, i) => row(c.photo, i ? 'side' : 'lead', c.lineup[2], [1.35, 1.3, 1][i]))
  COACHES.forEach(c => { t['/coaches/' + c.slug] = [row(c.photo, 'full', c.hero[2], c.heroM[2])] })
  PROGRAMMES.forEach(p => { t['/programmes/' + p.slug] = [row(p.photo, p.side ? 'half' : 'prog', p.hero[2], p.heroM[2])] })
  return t
}
/* eslint-disable no-undef */
function ask(t) { // becomes text in the page: keep it free of imports
  const w = innerWidth, h = innerHeight, big = w >= 1024, tall = Math.max(600, Math.min(h - 16, 1000)), seen = window.__early = {}
  const shape = { full: [w, tall], prog: [w, big ? tall : 620], half: big ? [w * .55, tall] : w >= 768 ? [w * .46, 620] : [w, 348], lead: big ? [w * .48, Math.min(560, w * .39)] : [w * .32, 370], side: big ? [w * .23, Math.min(560, w * .39)] : [w * .32, 370] }
  const link = o => { const l = document.createElement('link'); l.rel = 'preload'; l.as = 'image'; l.type = 'image/avif'; l.fetchPriority = 'high'; Object.assign(l, o); document.head.append(l) }
  const path = location.pathname.replace(/\/$/, '')
  if (!path) return link({ imageSrcset: '/img/server-600.avif 600w,/img/server-820.avif 820w,/img/server-1100.avif 1100w,/img/server-1660.avif 1660w', imageSizes: big ? '37vw' : devicePixelRatio > 2 ? '62vw' : '94vw' })
  for (const [n, r, sizes, k, z, zm] of t[path] || []) {
    const need = Math.max(shape[k][0], shape[k][1] * r) * (big ? z : zm) * Math.min(devicePixelRatio || 1, 2) * .92
    link({ href: '/img/' + n + '-' + (seen[n] = sizes.find(s => s >= need) || sizes[sizes.length - 1]) + '.avif' })
  }
}
export const earlyScript = photos => `(${ask})(${JSON.stringify(table(photos))})`
