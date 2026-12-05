import { Download, Mail, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cvHref, mailHref, telHref, whatsappHref } from '../../lib/links.ts'
import { cx } from '../../lib/ui.ts'
import { WhatsAppIcon } from '../ui/icons.tsx'

const item = 'flex flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-xs font-semibold'

/**
 * Phones only: a slim bar that keeps the four contact actions one tap away.
 * It slides in once the hero's buttons scroll out of view, and steps aside
 * while the Contact section (which has the same actions) is on screen.
 */
export function MobileActionBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const heroActions = document.getElementById('hero-actions')
    const contact = document.getElementById('contact')
    if (!heroActions || !contact || typeof IntersectionObserver === 'undefined') return

    let heroInView = true
    let contactInView = false
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroActions) heroInView = entry.isIntersecting
          else contactInView = entry.isIntersecting
        }
        setVisible(!heroInView && !contactInView)
      },
      // Buttons that have slid under the 4rem sticky header count as out of view.
      { rootMargin: '-64px 0px 0px 0px' },
    )
    observer.observe(heroActions)
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Quick contact"
      inert={!visible}
      className={cx(
        'fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur-md transition-transform duration-300 md:hidden',
        visible ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cx(item, 'text-accent')}
          >
            <WhatsAppIcon size={22} />
            WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={telHref} className={cx(item, 'text-ink')}>
            <Phone size={20} aria-hidden="true" />
            Call
          </a>
        </li>
        <li>
          <a href={mailHref} className={cx(item, 'text-ink')}>
            <Mail size={20} aria-hidden="true" />
            Email
          </a>
        </li>
        <li>
          <a href={cvHref} download className={cx(item, 'text-ink')}>
            <Download size={20} aria-hidden="true" />
            CV
          </a>
        </li>
      </ul>
    </nav>
  )
}
