// node scripts/shot.mjs "<path>" <name> [widths] : scrolls the page like a person, then photographs it
import puppeteer from 'puppeteer-core'
const [,, path = '', name = 'home', ws = '1440,390'] = process.argv
await Promise.all(ws.split(',').map(async w => {
  // one browser each: background tabs pause their animations
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] })
  const p = await b.newPage(), errs = []
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text())); p.on('response', r => r.status() > 399 && errs.push(r.status() + r.url()))
  const h = +w < 600 ? 844 : 900
  await p.setViewport({ width: +w, height: h, hasTouch: +w < 1024, isMobile: +w < 1024 })
  await p.goto('http://localhost:5199/' + path, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2800))
  await p.screenshot({ path: `shots/${name}-${w}-top.png` })
  const H = await p.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < H; y += h * .5) { await p.evaluate(y => window.scrollTo(0, y), y); await new Promise(r => setTimeout(r, 200)) }
  await new Promise(r => setTimeout(r, 1500))
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  await p.evaluate(() => { document.querySelector('.head').style.display = 'none' })
  await p.screenshot({ path: `shots/${name}-${w}.png`, fullPage: true })
  console.log(name, w, 'height', H, 'overflow', over, errs.slice(0, 6))
  await b.close()
}))
