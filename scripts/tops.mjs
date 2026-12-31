// First screen of every page, one browser per size
import puppeteer from 'puppeteer-core'
const pages = (process.argv[3] || ',club,programmes,programmes/junior-performance,coaches,coaches/marco-vidal,membership,contact').split(',')
await Promise.all((process.argv[2] || '1440x900,1366x660,1024x768,820x1180').split(',').map(async s => {
  const [w, h] = s.split('x').map(Number), b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const p = await b.newPage(); await p.setViewport({ width: w, height: h })
  for (const [i, u] of pages.entries()) { await p.goto('http://localhost:5199/' + u, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2700)); await p.screenshot({ path: `shots/t${s}-${i}.png` }) }
  await b.close()
}))
