import { useEffect, useState } from 'react'
import { profile } from '../data/profile.ts'
import { cx } from '../lib/cx.ts'
import { gmailCompose } from '../lib/links.ts'
import { MagneticLink } from './MagneticLink.tsx'

const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Recognition', id: 'recognition' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
] as const

// Every section on the page, top to bottom, for the active-link highlight.
const SECTION_IDS = ['hero', ...NAV_LINKS.map((link) => link.id)]

/**
 * The fixed bar at the top. It turns solid once the page scrolls, highlights
 * the section on screen, and becomes a full-screen menu on phones.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY

      // Two thresholds, so the bar does not flicker around one scroll position.
      setScrolled((was) => (y > 80 ? true : y < 20 ? false : was))

      let current = 'hero'
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const section = document.getElementById(SECTION_IDS[i])
        if (section && y >= section.offsetTop - 120) {
          current = SECTION_IDS[i]
          break
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header>
      <nav className={cx('navbar', scrolled && 'scrolled', menuOpen && 'menu-open')} aria-label="Primary">
        <div className="nav-container">
          <a className="logo" href="#hero" onClick={closeMenu}>
            {profile.name}
          </a>

          <ul className={cx('nav-links', menuOpen && 'open')} id="primary-navigation">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className={active === link.id ? 'active' : undefined}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <MagneticLink
                href={gmailCompose(`Hiring Inquiry — ${profile.name}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta"
                onClick={closeMenu}
              >
                Hire Me
              </MagneticLink>
            </li>
          </ul>

          <button
            type="button"
            className={cx('hamburger', menuOpen && 'active')}
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            aria-controls="primary-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  )
}
