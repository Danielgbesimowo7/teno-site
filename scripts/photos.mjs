// Every photo on every page must have loaded once it has been on screen. Usage: photos.mjs [widths]
import puppeteer from 'puppeteer-core'
const all = ['', 'club', 'programmes', 'membership', 'contact', 'coaches', ...['marco-vidal', 'elena-ruiz', 'idris-kane'].map(s => 'coaches/' + s), ...['elite-performance', 'competitive-development', 'junior-performance', 'private-coaching', 'athletic-conditioning'].map(s => 'programmes/' + s)]
const pages = process.argv[3] ? process.argv[3].split(',') : all
await Promise.all((process.argv[2] || '1440,820,390').split(',').map(async w => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }), p = await b.newPage(); let n = 0, bad = []
  await p.setViewport({ width: +w, height: 900 })
  for (const u of pages) {
    await p.goto('http://localhost:5199/' + u, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 500))
    const H = await p.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < H; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await new Promise(r => setTimeout(r, 70)) }
    await p.waitForFunction(() => [...document.querySelectorAll('img')].every(i => !i.offsetWidth || (i.currentSrc && i.naturalWidth > 0)), { timeout: 8000 }).catch(() => {}) // a busy computer is slow, not broken
    const r = await p.evaluate(() => [...document.querySelectorAll('img')].filter(i => i.offsetWidth).map(i => [i.currentSrc && i.naturalWidth > 0, i.alt || i.closest('a')?.textContent || i.className]))
    n += r.length; bad.push(...r.filter(x => !x[0]).map(x => '/' + u + ' ' + x[1]))
    const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) bad.push('/' + u + ' overflow ' + o)
  }
  console.log(bad.length ? 'FAIL' : 'pass', w, n + ' photos', bad.join(' | ')); await b.close()
}))
