// Every photo as drawn on a 2x screen, cut out at true size
import puppeteer from 'puppeteer-core'
import fs from 'fs'
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }), got = {}
await Promise.all([['', 'membership', 'programmes/junior-performance', 'coaches/marco-vidal'], ['club', 'contact', 'programmes', 'programmes/private-coaching'], ['coaches', 'coaches/idris-kane', 'coaches/elena-ruiz']].map(async list => { const c = await b.createBrowserContext(), p = await c.newPage(); await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
  for (const u of list) { await p.goto('http://localhost:5199/' + u, { waitUntil: 'load' }); await p.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager' }); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))) })
    for (const [i, e] of (await p.$$('.pic')).entries()) { const n = await e.evaluate(x => x.offsetWidth > 60 && x.querySelector('img').currentSrc.split('/').pop().replace(/-\d+\.webp/, '')); if (!n) continue; const k = `${n}~${u.replace('/', '-') || 'home'}~${i}`; await e.screenshot({ path: `shots/c-${k}.png` }).then(() => { got[k] = 1 }).catch(() => {}) } } }))
await b.close(); console.log(Object.keys(got).length)
