import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { earlyScript } from './src/lib/early.js'

// Link previews need full addresses. Vercel supplies the live domain while it builds.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = domain ? 'https://' + domain : ''
const share = { name: 'share-address', transformIndexHtml: html => html.replaceAll('%SITE%', site) }

// The opening photo and the typeface are asked for straight away, before any code has arrived.
const early = {
  name: 'early',
  transformIndexHtml: { order: 'post', handler: (html, { bundle }) => {
    const font = Object.keys(bundle || {}).find(f => /urbanist-latin-wght-normal.*woff2$/.test(f))
    return [
      { tag: 'script', children: earlyScript(JSON.parse(readFileSync('src/lib/photos.json', 'utf8'))), injectTo: 'head-prepend' },
      ...(font ? [{ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: '/' + font, crossorigin: true }, injectTo: 'head-prepend' }] : []),
    ]
  } },
}

export default defineConfig({ plugins: [react(), tailwindcss(), share, early], server: { port: 5199 }, preview: { port: 5198 } })
