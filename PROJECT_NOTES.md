# Aura Beauty Landing - Project Notes

## Purpose
Portfolio landing page for a beauty salon. The first version is based on the user's generated visual reference and keeps the same structure: hero, services, specialists, before/after, contraindications, certificates, prices, online booking, procedure packages, and contacts.

## Local Project
- Local path: `/Users/vyacheslavbabenko/Documents/Codex/My Landing Portfolio/Aura_beauty`
- Main files: `index.html`, `styles.css`, `script.js`, `assets/`
- This is a frontend/static landing, prepared for Vercel and Docker.

## Visual Assets
- Cropped local assets were generated from the user's Aura Beauty reference image.
- Source reference in project: `assets/reference-full.jpg`

## Common Local Commands
```bash
cd "/Users/vyacheslavbabenko/Documents/Codex/My Landing Portfolio/Aura_beauty"
python3 -m http.server 8080
```

## Docker
```bash
docker compose up --build
```

## Deployment
- Production URL: `https://aura-beauty-pearl.vercel.app`
- Vercel project: `slavabprojects/aura-beauty`
- Inspect URL: `https://vercel.com/slavabprojects/aura-beauty/2ziJk6HJyhftENCgnCk59e2nsPEm`
- `vercel.json` is included for clean URLs.
- Do not commit or expose Vercel tokens.

## Notes For Next Session
- Check desktop and mobile screenshots before publishing.
- Replace placeholder contact/address data if the user provides real salon details.
- If publishing on Vercel, link this folder as a separate project.

## Update - 2026-06-26
- Footer redesigned to match the user's reference: address, phone/time, socials, CTA, copyright and legal links.
- Before/after images replaced with crops from the user's second screenshot.
- Specialist portraits regenerated with imagegen for a more natural look and recropped as stable circular portraits.

## Update - 2026-06-26 Full-Quality Assets
- Replaced low-resolution screenshot crops with the user's full-quality generated assets.
- Updated hero, service, before/after, package, and contact background images.
- Adjusted before/after image ratio to 4:3 and restored captions below the cards.

## Update - 2026-06-27 QA and booking
- Checked 375 px, 768 px, and 1440 px layouts with browser screenshots.
- Improved tablet grids, calendar touch targets, keyboard focus, accordion content, and legal dialogs.
- Added a dynamic calendar, consistent phone/hours, SEO, structured data, favicon, and social metadata.
- Added `/api/booking` for Telegram delivery using `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
- Telegram delivery remains inactive until both environment variables are configured in Vercel.

## Update - 2026-06-27 Interactive comparisons
- Split all three before/after collages into six optimized image assets.
- Replaced static collages with draggable comparison sliders for nails, facial care, and hair.
- Verified range controls at mobile and desktop sizes, including keyboard operation.
- Telegram booking was activated and confirmed with a successful production test.

## Update - 2026-06-27 Portfolio and performance
- Added a concise portfolio README and project cover image.
- Replaced delivered page images with optimized WebP variants and native lazy loading.
- Added LCP image priority and fixed the remaining Lighthouse contrast and accessible-name issues.
- Local Lighthouse results: Performance 99, Accessibility 100, Best Practices 100, SEO 100.
- GitHub repository: `https://github.com/slavabk-git/aura-beauty`.
