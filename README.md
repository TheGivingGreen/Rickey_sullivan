# Rickey Sullivan Golf

Responsive golf instruction site built with Next.js, TypeScript, Tailwind CSS and GSAP. Includes six main pages, three player profiles and a silent photo sequence.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.

## Preview and build

- `npm run preview` generates a standalone RickeySullivanGolf.html for offline review.
- `npm run build` exports nine static routes into out/. Serve at the domain root.
- The inquiry form only creates a local draft. No form data is transmitted.

Edit player entries in app/data.ts, page content in app/Site.tsx and styling in app/style.css. Images are in public/. Photographs remain the property of their respective owners.

## GitHub Pages

Build with `NEXT_PUBLIC_BASE_PATH=/Rickey_sullivan npm run build`. Publish the contents of `out/` including an empty `.nojekyll` on `gh-pages` at the repository root. Rebuild after source changes.
