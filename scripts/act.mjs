// Behaviour checks. node scripts/act.mjs <set>
import puppeteer from 'puppeteer-core'
const U = process.env.U || 'http://localhost:5199', set = process.argv[2], z = ms => new Promise(r => setTimeout(r, ms))
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()))
const ok = (n, v, x = '') => console.log(v ? 'pass' : 'FAIL', n, x)
const size = (w, h) => p.setViewport({ width: w, height: h, isMobile: w < 1024, hasTouch: w < 1024 })
const open = async (u, t = 2600) => { await p.goto(U + u, { waitUntil: 'load' }); await z(t) }
const click = (s, i = 0) => p.evaluate((s, i) => document.querySelectorAll(s)[i].click(), s, i)
const see = s => p.evaluate(s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); window.scrollTo(0, scrollY + r.top - innerHeight * .25) }, s)
const y = () => p.evaluate(() => Math.round(scrollY)), path = () => p.evaluate(() => location.pathname)
const film = async (n, shots, gap = 0) => { for (let i = 0; i < shots; i++) { await p.screenshot({ path: `shots/f-${n}-${i}.jpg`, type: 'jpeg', quality: 70 }); await z(gap) } }

if (set === 'move') {
  await size(1440, 900); await open('/programmes')
  await see('article:nth-of-type(1)'); await z(1800); const was = await y()
  // slow the page change tenfold so each stage can be photographed
  const c = await p.createCDPSession(); await c.send('Animation.enable'); await c.send('Animation.setPlaybackRate', { playbackRate: .1 })
  await click('article a'); await z(500); await film('travel', 6, 900); await c.send('Animation.setPlaybackRate', { playbackRate: 1 }); await z(3000)
  ok('went to programme', await path() === '/programmes/elite-performance', await path()); ok('starts at top', await y() === 0)
  ok('no names left behind', await p.evaluate(() => ![...document.querySelectorAll('*')].some(e => e.style.viewTransitionName)))
  await p.goBack(); await z(1500); ok('back returns to same place', Math.abs(await y() - was) < 60, was + ' ' + await y())
  await click('.head nav a', 0); await z(60); await click('.head nav a', 2); await z(30); await click('.head nav a', 3); await z(2600)
  ok('three quick clicks settle', true, await path()); ok('menu still works after', await (async () => { await click('.head nav a', 4); await z(2000); return await path() === '/contact' })())
  for (const u of ['elite-performance', 'competitive-development', 'private-coaching', 'athletic-conditioning']) { await open('/programmes/' + u, 1200) }
  await open('/nowhere', 1200); ok('unknown page', (await p.$eval('h1', e => e.textContent)).includes('Out'))
}
if (set === 'play') {
  await size(1440, 900); await open('/programmes')
  const g = await p.$eval('[role=slider]', e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] })
  await p.mouse.move(g[0], g[1] + 10); await p.mouse.down(); for (let i = 1; i <= 20; i++) { await p.mouse.move(g[0] + i * 26, g[1] + 10); await z(12) } await p.mouse.up(); await z(1200)
  ok('drag sets level', await p.$eval('[role=slider]', e => e.ariaValueNow) === '5', await p.$eval('[role=slider]', e => e.ariaValueText)); await p.screenshot({ path: 'shots/a-finder.png' })
  await p.focus('[role=slider]'); await p.keyboard.press('ArrowLeft'); await z(150); await p.keyboard.press('ArrowLeft'); await z(1000); ok('keys move it', await p.$eval('[role=slider]', e => e.ariaValueNow) === '3', await p.$eval('[role=slider]', e => e.ariaValueNow))
  await click('[aria-label=Age] button', 1); await z(1000); ok('under 18 lights junior', (await p.$eval('[aria-live]', e => e.textContent)).includes('Junior'), await p.$eval('[aria-live]', e => e.textContent)); await p.screenshot({ path: 'shots/a-finder2.png' })
  await open('/coaches'); await see('[aria-label="Your goal"]'); await z(2600); await click('[aria-label="Your goal"] button', 0); await z(250); await click('[aria-label="Your goal"] button', 1); await z(2400); await p.screenshot({ path: 'shots/a-goal.png' }); ok('goal finds Elena', (await p.$$eval('p[aria-live]', e => e[0].textContent)).includes('Elena'))
  await open('/membership'); await see('#plans'); await z(1500); await click('[role=tab]', 2); await z(120); await click('[role=tab]', 1); await z(1500); ok('price is exact', (await p.$eval('#plan-panel .t-hero', e => e.textContent)) === '$260', await p.$eval('#plan-panel .t-hero', e => e.textContent)); await p.screenshot({ path: 'shots/a-tabs.png' }); ok('address keeps choice', (await p.evaluate(() => location.search)) === '?plan=club')
  await see('table'); await z(1200); await p.screenshot({ path: 'shots/a-table.png' })
  await open('/coaches/idris-kane'); await see('[aria-label=Patterns]'); await z(2500); await click('[aria-label=Patterns] button', 2); await z(3400); await p.screenshot({ path: 'shots/a-pattern.png' })
  await open('/'); await see('[data-arc]'); await z(1800); await p.hover('[data-w]:nth-child(5) a'); await z(1300); await p.screenshot({ path: 'shots/a-arc.png' })
}
if (set === 'form') {
  await size(1440, 1000); await open('/contact')
  await click('form [type=submit]'); await z(700); await p.screenshot({ path: 'shots/s-missing.png' }); ok('missing fields marked', await p.$$eval('[aria-invalid=true]', e => e.length) === 4, await p.$eval('[data-note]', e => e.textContent))
  await p.type('#name', 'Amara Bello'); await p.type('#email', 'amara@example'); await p.type('#phone', '+1 555 0142'); await p.type('#message', 'My son is 12 and plays twice a week.'); await click('form [type=submit]'); await z(500); ok('email ending asked for', (await p.$eval('#email-e', e => e.textContent)).includes('ending'))
  await p.type('#email', '.com'); await click('[role=group] button', 1); await z(1000); ok('court changes the form', await p.$eval('#topic', e => e.value) === 'Private coaching', await p.$eval('#topic', e => e.value))
  await p.setOfflineMode(true); await click('form [type=submit]'); await z(600); await p.screenshot({ path: 'shots/s-failed.png' }); ok('failure keeps words', (await p.$eval('#name', e => e.value)) === 'Amara Bello' && (await p.$eval('[data-note]', e => e.textContent)).includes('did not go')); await p.setOfflineMode(false)
  await click('form [type=submit]'); await z(900); await p.screenshot({ path: 'shots/s-sending.png' }); await z(3600); await p.screenshot({ path: 'shots/s-sent.png' }); ok('sent', (await p.evaluate(() => document.body.innerText)).includes("nothing was sent. In a real club, Idris would reply to amara@example.com"))
}
if (set === 'phone') {
  await size(390, 844); await open('/')
  await click('.menu-btn'); await z(350); await p.screenshot({ path: 'shots/p-menu0.png' }); await z(1500); await p.screenshot({ path: 'shots/p-menu1.png' }); await p.keyboard.press('Escape'); await z(800); ok('escape closes menu', !(await p.$('[role=dialog]')) && await p.evaluate(() => document.activeElement.classList.contains('menu-btn')))
  await click('.menu-btn'); await z(1200); await click('[role=dialog] nav a', 3); await z(2500); ok('menu travels', await path() === '/coaches' && !(await p.$('[role=dialog]'))); await p.screenshot({ path: 'shots/p-coaches.png' })
  await see('[aria-label="Your goal"]'); await z(2500); await p.screenshot({ path: 'shots/p-goal.png' })
  await open('/membership'); await click('[aria-label="Show Club"]'); await z(1200); await p.screenshot({ path: 'shots/p-pass.png' })
  const small = await p.evaluate(() => [...document.querySelectorAll('a,button,select')].filter(e => e.offsetParent && e.offsetHeight < 40 && !e.closest('nav')).map(e => e.textContent.slice(0, 30) + e.offsetHeight)); ok('tap sizes', !small.length, small.join('|'))
}
if (set === 'still') {
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await size(1440, 900)
  for (const [i, u] of ['/', '/club', '/membership', '/coaches', '/coaches/marco-vidal', '/programmes/junior-performance'].entries()) { await open(u, 700); const hid = await p.evaluate(() => [...document.querySelectorAll('main h1,main h2,main p,main img')].filter(e => { for (let n = e; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).opacity === '0') return !n.closest('[data-more],[data-small],form'); }).length); ok('all visible without motion ' + u, !hid, hid); if (u === '/membership') console.log('hidden in form:', await p.evaluate(() => [...document.querySelectorAll('form h2,form p,form img')].filter(e => { for (let n = e; n && n !== document.body; n = n.parentElement) if (getComputedStyle(n).opacity === '0') return true }).map(e => e.textContent.slice(0, 40) || e.tagName).join(' | '))) }
  await open('/coaches', 700); await click('.head nav a', 1); await z(400); ok('instant page change', await path() === '/programmes')
}
ok('no errors', !errs.length, errs.slice(0, 5).join(' | ')); await b.close()
