import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from 'vite'
import { profile } from './src/data/profile.ts'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const head = (tag: string, attrs: Record<string, string>, children?: string): HtmlTagDescriptor => ({
  tag,
  attrs,
  children,
  injectTo: 'head',
})

/**
 * Builds the page title, description, link-preview tags, structured data and
 * the no-JavaScript fallback from src/data/profile.ts, so they can never drift
 * from what the page itself says.
 */
function profileMeta(siteUrl: string): Plugin {
  const title = `${profile.name} — ${profile.headline}`
  const { description } = profile.seo
  const { contact } = profile
  const pageUrl = siteUrl ? `${siteUrl}/` : undefined
  // Link previews need an absolute image URL, which needs VITE_SITE_URL.
  const imageUrl = siteUrl ? `${siteUrl}/og.png` : 'og.png'
  const phoneDigits = contact.phone.replace(/\D/g, '')

  // The Languages tag group reads "English (Fluent)"; structured data wants just the name.
  const languageGroup = profile.skills.more.find((group) => group.title === 'Languages')
  const languages = (languageGroup?.items ?? []).map((item) => item.replace(/\s*\(.*\)$/, ''))
  const otherSkills = profile.skills.more.filter((group) => group !== languageGroup)

  // Phone and email are deliberately left out of the structured data.
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline,
    description,
    ...(pageUrl ? { url: pageUrl } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.city,
      addressCountry: profile.countryCode,
    },
    sameAs: [contact.linkedin],
    knowsAbout: [
      ...profile.skills.tech.map((skill) => skill.name),
      ...profile.skills.lead.items,
      ...otherSkills.flatMap((group) => group.items),
    ],
    knowsLanguage: languages,
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education[0].school },
  }

  const noscript = [
    '<div style="max-width:40rem;margin:3rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6">',
    `<h1>${escapeHtml(profile.name)}</h1>`,
    `<p><strong>${escapeHtml(profile.headline)}</strong> · ${escapeHtml(profile.location)}</p>`,
    `<p>${escapeHtml(description)}</p>`,
    '<p>',
    `<a href="https://wa.me/${contact.whatsapp[0]?.number ?? phoneDigits}">WhatsApp</a> · `,
    `<a href="tel:+${phoneDigits}">${escapeHtml(contact.phone)}</a> · `,
    `<a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a> · `,
    `<a href="${escapeHtml(contact.linkedin)}">LinkedIn</a> · `,
    `<a href="${escapeHtml(contact.cv)}">Download CV</a>`,
    '</p>',
    '</div>',
  ].join('')

  return {
    name: 'profile-meta',
    transformIndexHtml() {
      return [
        head('title', {}, escapeHtml(title)),
        head('meta', { name: 'description', content: description }),
        head('meta', { name: 'author', content: profile.name }),
        head('meta', { property: 'og:type', content: 'profile' }),
        head('meta', { property: 'og:site_name', content: profile.name }),
        head('meta', { property: 'og:title', content: title }),
        head('meta', { property: 'og:description', content: description }),
        head('meta', { property: 'og:image', content: imageUrl }),
        head('meta', { property: 'og:image:width', content: '1200' }),
        head('meta', { property: 'og:image:height', content: '630' }),
        head('meta', { property: 'og:image:alt', content: `${profile.name}, ${profile.headline}` }),
        head('meta', { name: 'twitter:card', content: 'summary_large_image' }),
        head('meta', { name: 'twitter:title', content: title }),
        head('meta', { name: 'twitter:description', content: description }),
        head('meta', { name: 'twitter:image', content: imageUrl }),
        ...(pageUrl
          ? [
              head('meta', { property: 'og:url', content: pageUrl }),
              head('link', { rel: 'canonical', href: pageUrl }),
            ]
          : []),
        head(
          'script',
          { type: 'application/ld+json' },
          JSON.stringify(person).replace(/</g, '\\u003c'),
        ),
        { tag: 'noscript', children: noscript, injectTo: 'body' } satisfies HtmlTagDescriptor,
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  // Vercel tells the build its production address, so nothing needs setting there.
  // Anywhere else, or to override it, set VITE_SITE_URL.
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : ''))
    .trim()
    .replace(/\/+$/, '')

  if (command === 'build' && !siteUrl) {
    console.warn(
      '\n[profile-meta] VITE_SITE_URL is not set. The site builds and works, but link previews ' +
        '(WhatsApp, LinkedIn) need the final address: put it in .env.production (see .env.example).\n',
    )
  }

  return {
    // Relative asset paths, so the built site works at a domain root or in a subfolder.
    base: './',
    plugins: [react(), tailwindcss(), profileMeta(siteUrl)],
  }
})
