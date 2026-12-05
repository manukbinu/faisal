/**
 * Renders the link-preview card (public/og.png, 1200×630) and the iOS
 * home-screen icon (public/apple-touch-icon.png) from src/data/profile.ts and
 * the portrait photo.
 *
 *   npm run og
 *
 * Run it again whenever the name, headline or photo changes. It needs Google
 * Chrome or Chromium; set CHROME_PATH if yours is somewhere unusual.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { profile } from '../src/data/profile.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const work = join(root, 'node_modules', '.tmp', 'og')

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((path) => path && existsSync(path))

if (!chrome) {
  console.error('Chrome was not found. Set CHROME_PATH to its executable and run again.')
  process.exit(1)
}

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Fonts and the photo are inlined, so each page is one self-contained file.
const dataUri = (file, mime) =>
  `data:${mime};base64,${readFileSync(join(root, file)).toString('base64')}`

const fontFile = (name) => `node_modules/@fontsource-variable/${name}-latin-wght-normal.woff2`

const head = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Display; font-weight: 200 800; src: url(${dataUri(fontFile('plus-jakarta-sans/files/plus-jakarta-sans'), 'font/woff2')}) format('woff2'); }
@font-face { font-family: Body; font-weight: 100 900; src: url(${dataUri(fontFile('inter/files/inter'), 'font/woff2')}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 100%; height: 100%; overflow: hidden; }
</style></head>`

function render(name, width, height, body) {
  const page = join(work, `${name}.html`)
  const output = join(root, 'public', `${name}.png`)
  writeFileSync(page, `${head}<body>${body}</body></html>`)

  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      // A throwaway profile, so this never touches an open Chrome window.
      `--user-data-dir=${join(work, 'chrome-profile')}`,
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      '--virtual-time-budget=2000',
      `--screenshot=${output}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'ignore', timeout: 60_000 },
  )
  console.log(`wrote public/${name}.png (${width}×${height})`)
}

const green = '#34d399'
const [firstFact] = profile.facts
const footer = [
  profile.location,
  firstFact ? `${firstFact.value} ${firstFact.label.toLowerCase()}` : '',
].filter(Boolean)

const pill = profile.openToWork
  ? `<div style="display:inline-flex;align-items:center;gap:14px;padding:12px 28px 12px 20px;border-radius:999px;background:rgba(255,255,255,.12);border:1.5px solid rgba(110,231,183,.6);font-size:28px;font-weight:600;color:#6ee7b7">
       <span style="width:16px;height:16px;border-radius:50%;background:${green}"></span>
       Open to work · ${escapeHtml(profile.availability)}
     </div>`
  : '<div></div>'

const card = `
<div style="position:relative;width:1200px;height:630px;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;font-family:Body,sans-serif;background:radial-gradient(900px 520px at 100% 0%,rgba(16,185,129,.34),transparent 62%),radial-gradient(760px 520px at 0% 100%,rgba(138,180,255,.2),transparent 62%),#00366d">
  <div style="display:flex;align-items:center;justify-content:space-between">
    ${pill}
    <img src="${dataUri('src/assets/faisal.jpg', 'image/jpeg')}" alt="" style="width:136px;height:136px;border-radius:50%;object-fit:cover;object-position:50% 18%;border:5px solid ${profile.openToWork ? green : 'rgba(255,255,255,.4)'};padding:5px">
  </div>
  <div>
    <div style="font-family:Display,sans-serif;font-weight:800;font-size:96px;line-height:1;letter-spacing:-0.035em">${escapeHtml(profile.name)}</div>
    <div style="margin-top:22px;font-family:Display,sans-serif;font-weight:600;font-size:42px;line-height:1.15;color:#c9d8ee">${escapeHtml(profile.headline)}</div>
  </div>
  <div style="display:flex;align-items:center;gap:18px;font-size:28px;font-weight:500;color:#c9d8ee">
    ${footer.map((text) => `<span>${escapeHtml(text)}</span>`).join('<span style="opacity:.5">•</span>')}
  </div>
</div>`

const icon = `
<div style="width:180px;height:180px;display:grid;place-items:center;background:#00366d;color:#fff;font-family:Display,sans-serif;font-weight:800;font-size:84px;letter-spacing:-0.04em">${escapeHtml(profile.initials)}</div>`

mkdirSync(work, { recursive: true })
try {
  render('og', 1200, 630, card)
  render('apple-touch-icon', 180, 180, icon)
} finally {
  rmSync(work, { recursive: true, force: true })
}
