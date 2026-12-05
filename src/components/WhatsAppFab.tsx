import { useState } from 'react'
import { cx } from '../lib/cx.ts'
import { whatsappLinks } from '../lib/links.ts'
import { Icon } from './Icon.tsx'

// Where each option sits above the main button when there are two numbers.
const OPTION_CLASS = ['opt-uae', 'opt-ind']

/**
 * The floating WhatsApp button. With one number in the content file it is a
 * direct link. With two it opens a small speed-dial, one option per number.
 */
export function WhatsAppFab() {
  const [open, setOpen] = useState(false)

  if (whatsappLinks.length === 1) {
    return (
      <div className="wa-fab">
        <a
          href={whatsappLinks[0].href}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-main"
          aria-label="Chat on WhatsApp"
        >
          <Icon name="whatsapp" />
        </a>
      </div>
    )
  }

  return (
    <div className={cx('wa-fab', open && 'open')}>
      {whatsappLinks.slice(0, 2).map((link, index) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cx('wa-opt', OPTION_CLASS[index])}
          aria-label={`Chat on WhatsApp, ${link.label} number`}
          tabIndex={open ? undefined : -1}
        >
          <span className="wa-tip">Chat on WhatsApp &middot; {link.label}</span>
          {link.label}
        </a>
      ))}
      <button
        type="button"
        className="wa-main"
        onClick={() => setOpen((value) => !value)}
        aria-label="WhatsApp"
        aria-expanded={open}
      >
        <Icon name="whatsapp" />
      </button>
    </div>
  )
}
