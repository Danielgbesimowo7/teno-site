# Teno

Marketing site for Teno, a concept tennis and performance club. React, Vite, Tailwind, GSAP and Lenis.

```
npm install
npm run dev       # http://localhost:5199
npm run build     # production files in dist/
```

Hosted on Vercel: `vercel.json` holds the settings. Nothing else is required to publish.

- `src/lib/data.js` holds the programmes, coaches and memberships.
- `src/lib/enquiry.js` is where the enquiry form sends its answers. It is a demo and sends nothing until `VITE_ENQUIRY_URL` is set to an address that accepts a JSON POST.
- `public/img` holds each photo in several sizes, listed in `src/lib/photos.json`: AVIF, with WebP for older browsers.
- `src/lib/early.js` writes the request for each page's opening photo into `index.html`, so it loads before the code. `src/lib/photo.js` picks sizes and loads the rest ahead.
- `scripts/` holds the visual and interaction checks. They need Chrome and a running dev server.

Photos are from Pexels, under the Pexels licence. Icons are Iconsax. The typeface is Urbanist.
