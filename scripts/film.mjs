// Page change at a tenth of its speed: node scripts/film.mjs <from> <selector> <index> <name> <w> <h>
import puppeteer from 'puppeteer-core'
const [,, from, sel, i, name, w, h] = process.argv, z = ms => new Promise(r => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }), p = await b.newPage(); p.on('pageerror', e => console.log(e.message))
await p.setViewport({ width: +w, height: +h, isMobile: +w < 1024, hasTouch: +w < 1024 }); await p.goto('http://localhost:5199/' + from, { waitUntil: 'load' }); await z(1500)
await p.evaluate((s, i) => { const r = document.querySelectorAll(s)[i].getBoundingClientRect(); scrollTo(0, scrollY + r.top - innerHeight * .2) }, sel, +i); await z(2600)
const c = await p.createCDPSession(); await c.send('Animation.enable')
await p.screenshot({ path: `shots/${name}-0.jpg`, type: 'jpeg' })
await c.send('Animation.setPlaybackRate', { playbackRate: .08 }); await p.evaluate((s, i) => document.querySelectorAll(s)[i].click(), sel, +i); await z(250)
for (let k = 1; k < 7; k++) { await p.screenshot({ path: `shots/${name}-${k}.jpg`, type: 'jpeg' }); await z(k < 4 ? 500 : 1800) }
await c.send('Animation.setPlaybackRate', { playbackRate: 1 }); await z(1800); await p.screenshot({ path: `shots/${name}-7.jpg`, type: 'jpeg' }); await b.close()
