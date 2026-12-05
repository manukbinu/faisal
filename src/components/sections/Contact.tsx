import { useState, type FormEvent } from 'react'
import { profile } from '../../data/profile.ts'
import { cvHref, gmailCompose, linkedinHref, mailHref, telHref, whatsappHref } from '../../lib/links.ts'
import { Icon } from '../Icon.tsx'
import { Tilt } from '../Tilt.tsx'

type Field = 'name' | 'email' | 'message'

const EMPTY: Record<Field, string> = { name: '', email: '', message: '' }
const UNTOUCHED: Record<Field, boolean> = { name: false, email: false, message: false }

const isValid: Record<Field, (value: string) => boolean> = {
  name: (value) => value.trim().length >= 2,
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  message: (value) => value.trim().length >= 10,
}

/**
 * Contact cards, then a short form. The form has no server behind it: it opens
 * Gmail's compose window with the message filled in, as the reference site does.
 */
export function Contact() {
  const { contact } = profile
  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState(UNTOUCHED)
  const [sent, setSent] = useState(false)

  const invalid = (field: Field) => touched[field] && !isValid[field](values[field])

  const field = (name: Field) => ({
    value: values[name],
    onChange: (event: { target: { value: string } }) =>
      setValues((current) => ({ ...current, [name]: event.target.value })),
    onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
    className: invalid(name) ? 'invalid' : undefined,
    'aria-invalid': invalid(name) || undefined,
    'aria-describedby': invalid(name) ? `cf-${name}-error` : undefined,
  })

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!(Object.keys(isValid) as Field[]).every((name) => isValid[name](values[name]))) {
      setTouched({ name: true, email: true, message: true })
      return
    }
    const name = values.name.trim()
    const subject = `Portfolio Inquiry from ${name}`
    const body = `${values.message.trim()}\n\n— ${name} (${values.email.trim()})`
    window.open(gmailCompose(subject, body), '_blank', 'noopener')
    setSent(true)
    setValues(EMPTY)
    setTouched(UNTOUCHED)
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Let&rsquo;s Talk</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">{profile.contactIntro}</p>
        </div>

        <div className="contact-grid">
          <Tilt href={mailHref} className="contact-card">
            <Icon name="envelope" />
            <div>
              <span className="contact-label">Email</span>
              <span className="contact-value">{contact.email}</span>
            </div>
          </Tilt>
          <Tilt href={telHref} className="contact-card">
            <Icon name="phone" />
            <div>
              <span className="contact-label">{contact.phoneLabel}</span>
              <span className="contact-value">{contact.phone}</span>
            </div>
          </Tilt>
          <Tilt href={whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-card">
            <Icon name="whatsapp" />
            <div>
              <span className="contact-label">WhatsApp</span>
              <span className="contact-value">{contact.phone}</span>
            </div>
          </Tilt>
          <Tilt href={linkedinHref} target="_blank" rel="noopener noreferrer" className="contact-card">
            <Icon name="linkedin" />
            <div>
              <span className="contact-label">LinkedIn</span>
              <span className="contact-value">{contact.linkedinLabel}</span>
            </div>
          </Tilt>
          <div className="contact-card no-link">
            <Icon name="location" />
            <div>
              <span className="contact-label">Location</span>
              <span className="contact-value">{contact.locationLabel}</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" type="text" autoComplete="name" {...field('name')} />
              {invalid('name') && (
                <span id="cf-name-error" className="field-error">
                  Please enter your name (min 2 characters).
                </span>
              )}
            </div>
            <div className="form-field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" type="email" autoComplete="email" {...field('email')} />
              {invalid('email') && (
                <span id="cf-email-error" className="field-error">
                  Please enter a valid email address.
                </span>
              )}
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="cf-message">Message</label>
            <textarea id="cf-message" rows={5} {...field('message')} />
            {invalid('message') && (
              <span id="cf-message-error" className="field-error">
                Please enter a message (min 10 characters).
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            <Icon name="paper-plane" /> Send Message
          </button>

          {sent && (
            // <output> is announced by screen readers when it appears.
            <output className="form-status form-status-success">
              <Icon name="circle-check" /> Opening Gmail with your message ready to send…
            </output>
          )}
        </form>

        <div className="contact-cta">
          <a href={cvHref} download className="btn btn-outline btn-lg">
            <Icon name="download" /> Download CV
          </a>
        </div>
      </div>
    </section>
  )
}
