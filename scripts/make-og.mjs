/**
 * Renders the link-preview card (public/og.png, 1200×630) and the iOS
 * home-screen icon (public/apple-touch-icon.png) from src/data/profile.ts and
 * the portrait photo, in the same dark style as the site's hero.
 *
 *   npm run og
 *
 * Run it again whenever the name, titles or photo change. It needs Google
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

// The site's colours (src/index.css).
const color = { dark: '#0f172a', primary: '#1a56db', accent: '#06b6d4', text: '#e2e8f0', muted: '#94a3b8' }

const head = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Body; font-weight: 100 900; src: url(${dataUri(fontFile('inter/files/inter'), 'font/woff2')}) format('woff2'); }
@font-face { font-family: Mono; font-weight: 300 700; src: url(${dataUri(fontFile('fira-code/files/fira-code'), 'font/woff2')}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
html, body { width: 100%; height: 100%; overflow: hidden; background: ${color.dark}; }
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

const { hero } = profile
const titles = hero.titles
  .map((title, index) =>
    index === 0
      ? `<span style="color:${color.text};font-weight:600">${escapeHtml(title)}</span>`
      : escapeHtml(title),
  )
  .join(` <span style="color:${color.primary}">&middot;</span> `)

const badge = hero.badges[0]
  ? `<div style="margin-top:36px;display:inline-block;padding:11px 26px;border-radius:999px;background:rgba(26,86,219,.15);border:1.5px solid rgba(26,86,219,.4);color:${color.accent};font-size:26px;font-weight:500">${escapeHtml(hero.badges[0].text)}</div>`
  : ''

const card = `
<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:${color.dark};color:${color.text};font-family:Body,sans-serif">
  <div style="position:absolute;inset:0;background-image:linear-gradient(rgba(26,86,219,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(26,86,219,.08) 1px,transparent 1px);background-size:50px 50px"></div>
  <div style="position:absolute;width:640px;height:640px;border-radius:50%;background:${color.primary};filter:blur(110px);opacity:.3;top:-260px;left:-160px"></div>
  <div style="position:absolute;width:460px;height:460px;border-radius:50%;background:${color.accent};filter:blur(110px);opacity:.18;bottom:-200px;right:-80px"></div>

  <div style="position:relative;height:100%;display:flex;align-items:center;justify-content:space-between;gap:56px;padding:0 80px">
    <div>
      <div style="font-size:30px;font-weight:500;color:${color.accent}">${escapeHtml(hero.greeting)}</div>
      <div style="margin-top:6px;font-size:80px;font-weight:800;line-height:1.1;letter-spacing:-0.02em;background:linear-gradient(135deg,#fff 0%,${color.accent} 100%);-webkit-background-clip:text;background-clip:text;color:transparent">${escapeHtml(profile.name)}</div>
      <div style="margin-top:18px;font-size:26px;font-weight:500;color:${color.muted};white-space:nowrap">${titles}</div>
      ${badge}
    </div>
    <div style="flex-shrink:0;width:268px;height:268px;border-radius:50%;padding:5px;background:linear-gradient(135deg,${color.primary},${color.accent},${color.primary});box-shadow:0 0 60px rgba(26,86,219,.45),0 0 120px rgba(6,182,212,.22)">
      <img src="${dataUri('src/assets/faisal.jpg', 'image/jpeg')}" alt="" style="display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center top;border:4px solid ${color.dark}">
    </div>
  </div>
</div>`

const icon = `
<div style="width:180px;height:180px;display:grid;place-items:center;background:linear-gradient(135deg,${color.primary},${color.accent});color:#fff;font-family:Body,sans-serif;font-weight:800;font-size:82px;letter-spacing:-0.04em">${escapeHtml(profile.initials)}</div>`

mkdirSync(work, { recursive: true })
try {
  render('og', 1200, 630, card)
  render('apple-touch-icon', 180, 180, icon)
} finally {
  rmSync(work, { recursive: true, force: true })
}
