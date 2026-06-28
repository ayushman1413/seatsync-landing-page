# SeatSync — Landing Page

Static marketing/portfolio landing page for **SeatSync** (https://seatsync.live), the exam seat allotment system. Built to showcase the product for a resume/portfolio.

## What's inside
```
landing-page/
├── index.html        # all markup + Tailwind config (matches the app's design tokens)
├── styles.css        # custom styles (navbar scroll state, hero gradient, reveal anims)
├── app.js            # content data + interactions (reveal, count-up, lightbox, mobile nav)
└── assets/
    ├── logo.png      # SeatSync logo (copied from the app)
    └── screens/      # 39 product screenshots (WebP), extracted from the docs PDF
```

## Design
- Colors, font (Inter) and gradients mirror the SeatSync app: primary `#4F46E5`, indigo→violet hero, cyan accent `#06B6D4`, slate `#0F172A`.
- Fully responsive (mobile-first), with scroll-reveal, animated stat counters and a screenshot lightbox.
- No build step. Tailwind is loaded via the Play CDN, configured inline to match the app tokens.

## Run locally
Just open `index.html`, or serve the folder:
```bash
npx serve landing-page      # or: python3 -m http.server -d landing-page 8080
```

## Deploy
It's a fully static site — drop the `landing-page/` folder onto any host:
- **Netlify / Vercel** — drag-and-drop the folder, or point at this dir.
- **GitHub Pages** — push and serve from the folder.
- **Cloudflare Pages** — connect repo, output dir = `landing-page`.

## Notes
- Screenshots are optimized WebP (~1.5 MB total) and lazy-loaded.
- For best performance in production, replace the Tailwind Play CDN with a pre-built CSS file (`npx tailwindcss -o assets/tw.css --minify`).
