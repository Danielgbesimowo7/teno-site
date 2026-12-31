// Frame times on the production build. node scripts/smooth.mjs <w> <h> <cpu slowdown> <paths>
import puppeteer from 'puppeteer-core'
const [,, w, h, slow, list] = process.argv, U = 'http://localhost:5198', z = ms => new Promise(r => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }), p = await b.newPage()
await p.setViewport({ width: +w, height: +h, deviceScaleFactor: +(process.env.D || 1), isMobile: +w < 1024, hasTouch: +w < 1024 }); await p.emulateCPUThrottling(+slow)
const rec = async (n, act) => {
  await p.evaluate(() => { window.F = []; window.L = 0; new PerformanceObserver(l => l.getEntries().forEach(e => window.L += e.duration)).observe({ type: 'longtask' }); let a = performance.now(); window.on = true; const t = q => { F.push(q - a); a = q; window.on && requestAnimationFrame(t) }; requestAnimationFrame(t) })
  await act(); const [f, l] = await p.evaluate(() => { window.on = false; return [F.slice(2), L] }), s = [...f].sort((a, b) => a - b)
  console.log(`${w} x${slow} ${n.padEnd(34)} frames ${String(f.length).padStart(4)}  mid ${s[f.length >> 1].toFixed(1)}  p95 ${s[f.length * .95 | 0].toFixed(1)}  worst ${s.at(-1).toFixed(0)}  over 34ms ${f.filter(x => x > 34).length}  long tasks ${l.toFixed(0)}ms`)
}
for (const u of list.split(',')) {
  await p.goto(U + '/' + u, { waitUntil: 'load' }); await z(2500)
  await rec('scroll /' + u, async () => { if (+w < 1024) { const c = await p.createCDPSession(); for (let i = 0; i < 7; i++) await c.send('Input.synthesizeScrollGesture', { x: w / 2, y: h * .75, yDistance: -h * .6, speed: 1500, gestureSourceType: 'touch', preventFling: false }); return z(300) } await p.mouse.move(w / 2, h / 2); for (let i = 0; i < 45; i++) { await p.mouse.wheel({ deltaY: 160 }); await z(50) } await z(500) })
}
if (+w >= 1024 && !process.env.S) { await p.goto(U + '/programmes', { waitUntil: 'load' }); await z(1500); await p.evaluate(() => { const r = document.querySelector('article a').getBoundingClientRect(); scrollTo(0, scrollY + r.top - 180) }); await z(2000); await rec('page change with photo', async () => { await p.hover('article a'); await z(300); await p.evaluate(() => document.querySelector('article a').click()); await z(1600) }) }
await b.close()
