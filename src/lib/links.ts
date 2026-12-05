import { profile } from '../data/profile.ts'

const { contact } = profile
const phoneDigits = contact.phone.replace(/\D/g, '')

/** Tap-to-call link with the full international number. */
export const telHref = `tel:+${phoneDigits}`

/** WhatsApp click-to-chat link with a short prefilled greeting. */
export const whatsappHref = `https://wa.me/${contact.whatsapp.number ?? phoneDigits}?text=${encodeURIComponent(contact.whatsapp.greeting)}`

export const mailHref = `mailto:${contact.email}`

export const linkedinHref = contact.linkedin

/** The CV sits in public/, so it is addressed from the site's base path. */
export const cvHref = `${import.meta.env.BASE_URL}${contact.cv}`
