import { profile } from '../data/profile.ts'

const { contact } = profile
const phoneDigits = contact.phone.replace(/\D/g, '')

/** Tap-to-call link with the full international number. */
export const telHref = `tel:+${phoneDigits}`

export const mailHref = `mailto:${contact.email}`

export const linkedinHref = contact.linkedin

/** The CV sits in public/, so it is addressed from the site's base path. */
export const cvHref = `${import.meta.env.BASE_URL}${contact.cv}`

/** WhatsApp click-to-chat links, one per number in the content file. */
export const whatsappLinks = contact.whatsapp.map((entry) => ({
  label: entry.label,
  href: `https://wa.me/${entry.number ?? phoneDigits}?text=${encodeURIComponent(contact.whatsappGreeting)}`,
}))

/** The main WhatsApp link (the first number). */
export const whatsappHref = whatsappLinks[0].href

/** Opens Gmail's compose window addressed to him, with the subject (and message) filled in. */
export function gmailCompose(subject: string, body?: string): string {
  const query = [
    'view=cm',
    'fs=1',
    `to=${encodeURIComponent(contact.email)}`,
    `su=${encodeURIComponent(subject)}`,
    ...(body ? [`body=${encodeURIComponent(body)}`] : []),
  ].join('&')
  return `https://mail.google.com/mail/?${query}`
}
