import { profile } from '../data/profile.ts'
import { linkedinHref, mailHref, whatsappHref } from '../lib/links.ts'
import { Icon } from './Icon.tsx'

// Read once when the page loads, so rendering stays pure.
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          &copy; {year} &middot; {profile.name}
        </p>
        <div className="footer-links">
          <a href={linkedinHref} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <Icon name="whatsapp" />
          </a>
          <a href={mailHref} aria-label="Email">
            <Icon name="envelope" />
          </a>
        </div>
      </div>
    </footer>
  )
}
