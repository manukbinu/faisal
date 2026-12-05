import { Download, Mail, Phone } from 'lucide-react'
import { profile } from '../../data/profile.ts'
import { cvHref, linkedinHref, mailHref, telHref, whatsappHref } from '../../lib/links.ts'
import { Container } from '../layout/Container.tsx'
import { ButtonLink } from '../ui/ButtonLink.tsx'
import { CopyButton } from '../ui/CopyButton.tsx'
import { LinkedInIcon, WhatsAppIcon } from '../ui/icons.tsx'
import { Reveal } from '../ui/Reveal.tsx'

const invitation = `${
  profile.openToWork ? `I’m open to work and ${profile.availability.toLowerCase()}. ` : ''
}Reach me on WhatsApp, by phone or by email.`

export function Contact() {
  const { contact } = profile

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-feature px-6 py-10 text-on-feature shadow-card sm:px-12 sm:py-14">
            <div aria-hidden="true" className="feature-glow" />

            <div className="relative">
              <p className="text-sm font-semibold tracking-wider text-feature-accent uppercase">
                Contact
              </p>
              <h2
                id="contact-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                Let’s talk
              </h2>
              <p className="mt-4 max-w-xl text-lg text-pretty text-on-feature-muted">
                {invitation}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <ButtonLink href={whatsappHref} external variant="whatsapp" size="lg">
                  <WhatsAppIcon size={20} /> WhatsApp
                </ButtonLink>
                <ButtonLink href={telHref} variant="light" size="lg">
                  <Phone size={18} aria-hidden="true" /> Call
                </ButtonLink>
                <ButtonLink href={mailHref} variant="inverse" size="lg">
                  <Mail size={18} aria-hidden="true" /> Email
                </ButtonLink>
                <ButtonLink href={linkedinHref} external variant="inverse" size="lg">
                  <LinkedInIcon size={18} /> LinkedIn
                </ButtonLink>
                <ButtonLink
                  href={cvHref}
                  download
                  variant="inverse"
                  size="lg"
                  className="col-span-2"
                >
                  <Download size={18} aria-hidden="true" /> Download CV
                </ButtonLink>
              </div>

              {/* Printed in full: tapping to call does little on a desktop. */}
              {/* min-w-0 lets a row shrink to its column; long values wrap, never clip. */}
              <ul className="mt-10 grid gap-3 md:grid-cols-2">
                <li className="flex min-w-0 items-center gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 ring-inset sm:gap-4 sm:p-4">
                  <Phone size={20} aria-hidden="true" className="shrink-0 text-feature-accent" />
                  <p className="min-w-0 flex-1">
                    <span className="block text-sm text-on-feature-muted">Phone and WhatsApp</span>
                    <a
                      href={telHref}
                      className="block rounded-md font-semibold wrap-anywhere tabular-nums underline-offset-4 hover:underline sm:text-lg"
                    >
                      {contact.phone}
                    </a>
                  </p>
                  <CopyButton value={contact.phone} label="phone number" />
                </li>
                <li className="flex min-w-0 items-center gap-3 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/15 ring-inset sm:gap-4 sm:p-4">
                  <Mail size={20} aria-hidden="true" className="shrink-0 text-feature-accent" />
                  <p className="min-w-0 flex-1">
                    <span className="block text-sm text-on-feature-muted">Email</span>
                    <a
                      href={mailHref}
                      className="block rounded-md font-semibold wrap-anywhere underline-offset-4 hover:underline sm:text-lg"
                    >
                      {contact.email}
                    </a>
                  </p>
                  <CopyButton value={contact.email} label="email address" />
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
