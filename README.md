# Muhammed Faisal — portfolio

A single-page portfolio built with React, TypeScript, Vite and Tailwind CSS.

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
Edit the text there and every section, the page title and the link-preview tags update.
The components hold no text about Faisal.

Useful switches in that file:

- `openToWork` — set to `false` once he has a job. The green pill, the "Now" tile and the wording change.
- `facts` — the hero tiles. A number in a value ("15+", "2022") counts up when it scrolls into view; `countFrom` sets where it starts.
- `role` on each job — the CV gives no job titles, so none are shown until they are added.
- `url` and `image` on each "Selected work" card — add a live link or a screenshot (a file in `public/`).
- `issuer` and `url` on each certification.
- `visa` — left out on purpose. Add a line to show it in the About section.

## Change the look

Colours, fonts and shadows are design tokens at the top of [`src/index.css`](src/index.css),
once for the light theme and once for the dark one. Change them there and the whole site follows.

## Motion

All of it switches off for visitors who ask their device for reduced motion.

| Effect | Where it lives |
| --- | --- |
| Hero numbers count up | `src/components/ui/CountUp.tsx` |
| Skills cards stack while scrolling | `.stack-card` in `src/index.css`, `src/hooks/useStackDepth.ts` |
| Experience cards tilt in 3D with parallax | `.tilt-*` in `src/index.css`, `src/hooks/useTiltParallax.ts` (strength is set by the constants at the top) |
| Sections fade in on scroll | `.reveal` in `src/index.css`, `src/components/ui/Reveal.tsx` |

## Photo, CV and preview image

| File | What it is |
| --- | --- |
| `src/assets/faisal.jpg` | Portrait. The current one is taken from the CV and is small (161×208 px); a larger photo can replace it. |
| `public/Muhammed-Faisal-CV.pdf` | The CV behind every "Download CV" button. Replace the file to update it. |
| `public/og.png`, `public/apple-touch-icon.png` | Link-preview card and home-screen icon. |

After changing the name, headline or photo, regenerate the last two (needs Google Chrome):

```bash
npm run og
```

## Deployment

- **Code:** private GitHub repository `manukbinu/faisal`.
- **Hosting:** Vercel project `faisal`, live at <https://faisal-ebon.vercel.app>.
- **Publishing:** every push to `main` builds and goes live automatically.

WhatsApp and LinkedIn only show the preview image when its address is absolute. On Vercel the
build learns the site's address by itself, and it switches to a custom domain automatically on
the next deployment after one is added to the project.

To host it somewhere else, or to force a particular address, copy `.env.example` to
`.env.production`, set `VITE_SITE_URL`, run `npm run build` and upload the contents of `dist/`.
