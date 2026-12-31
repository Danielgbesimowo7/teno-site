import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Link previews need full addresses. Vercel supplies the live domain while it builds.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = domain ? 'https://' + domain : ''
const share = { name: 'share-address', transformIndexHtml: html => html.replaceAll('%SITE%', site) }

export default defineConfig({ plugins: [react(), tailwindcss(), share], server: { port: 5199 }, preview: { port: 5198 } })
