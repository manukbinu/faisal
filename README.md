# Muhammed Faisal — portfolio

A single-page portfolio built with React, TypeScript, Vite and Tailwind CSS, with GSAP for motion.

The design follows Manu K Binu's portfolio ([manukbinu.com](https://manukbinu.com)): same layout,
colours, cards and animations, with Faisal's content.

## Run it

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Change the content

Everything on the page comes from one file: [`src/data/profile.ts`](src/data/profile.ts).
Edit the text there and every section, the journey map, the page title and the link-preview
tags update. The components hold no text about Faisal.

Things to know in that file:

- **Skill percentages are estimates.** The CV gives no skill ratings, so each `proficiency`
  under `skills.tech` was set from how much the skill features in it. Faisal should replace
  them with his own numbers.
- `role` on each job — the CV gives no job titles, so the employer is the heading until one is added.
- `issuer` and `url` on each certification — not in the CV yet.
- `contact.whatsapp` — one entry per WhatsApp number. With two, the floating button opens a
  small menu, one option per number.
- `journey` — the nodes and guided tour of the "Explore My Journey" map.
- Text wrapped in `**double asterisks**` is shown in bold.

## Change the look

| What | Where |
| --- | --- |
| Colours and fonts | The tokens at the top of [`src/index.css`](src/index.css) |
| Layout and component styles | [`src/styles/portfolio.css`](src/styles/portfolio.css): a class-for-class port of the reference site's stylesheet, with this site's additions at the bottom |
| Icons | [`src/components/Icon.tsx`](src/components/Icon.tsx): Font Awesome drawings and brand logos, drawn as inline SVG |

## Motion

All of it switches off for visitors who ask their device for reduced motion.

| Effect | Where it lives |
| --- | --- |
| Opening intro: once per tab, skippable; add `?intro` to the address to replay | [`src/components/Intro.tsx`](src/components/Intro.tsx) |
| Hero particles, cursor glow, entrance sequence, scroll reveals, counters, skill bars, floating shapes | [`src/effects/effects.ts`](src/effects/effects.ts) |
| Cards that tilt in 3D under the mouse | [`src/components/Tilt.tsx`](src/components/Tilt.tsx) |
| Buttons pulled towards the mouse | [`src/components/MagneticLink.tsx`](src/components/MagneticLink.tsx) |
| "Explore My Journey" zoomable map | [`src/components/Journey.tsx`](src/components/Journey.tsx) |

## Photo, CV and preview image

| File | What it is |
| --- | --- |
| `src/assets/faisal.jpg` | Portrait, a square 800×800 px crop centred on the face (it is shown in circles, so a square crop keeps the framing the same everywhere). To replace it, use a photo at least 700 px wide and update the `width`/`height` on the `<img>` in `Hero.tsx` and `About.tsx` to match. |
| `public/Muhammed-Faisal-CV.pdf` | The CV behind every "Download CV" button. Replace the file to update it. |
| `public/og.png`, `public/apple-touch-icon.png` | Link-preview card and home-screen icon. |

After changing the name, titles or photo, regenerate the last two (needs Google Chrome):

```bash
npm run og
```

## Deployment

- **Code:** public GitHub repository `manukbinu/faisal`. Keep it public: on Vercel's free plan a commit to a private repository only deploys if its author owns the Vercel team, so a collaborator's pushes would be blocked.
- **Hosting:** Vercel project `faisal`, live at <https://faisalnijas.com> (also <https://faisal-ebon.vercel.app>).
- **Publishing:** every push to `main` builds and goes live automatically, usually within a minute. Vercel gives every other branch its own preview address, so a change can be looked at before it reaches `main`.
- **Checks:** every push also runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml) on GitHub Actions: `npm ci`, `npm run lint` and `npm run build`. A red cross next to a commit on GitHub means one of them failed; run `npm run lint` and `npm run build` locally to see why. The workflow only checks; Vercel does the publishing.

To change the site: edit, check with `npm run lint && npm run build`, then push to `main`.

WhatsApp and LinkedIn only show the preview image when its address is absolute. On Vercel the
build learns the site's address by itself, and it switches to a custom domain automatically on
the next deployment after one is added to the project.

To host it somewhere else, or to force a particular address, copy `.env.example` to
`.env.production`, set `VITE_SITE_URL`, run `npm run build` and upload the contents of `dist/`.
