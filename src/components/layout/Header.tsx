import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile.ts'
import { useActiveSection } from '../../hooks/useActiveSection.ts'
import { cvHref } from '../../lib/links.ts'
import { cx } from '../../lib/ui.ts'
import { ButtonLink } from '../ui/ButtonLink.tsx'
import { ThemeToggle } from '../ui/ThemeToggle.tsx'
import { Container } from './Container.tsx'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const

// "top" and "recognition" are watched too, so no link stays lit while they are on screen.
const WATCHED: readonly string[] = ['top', ...NAV.map((item) => item.id), 'recognition']

export function Header() {
  const active = useActiveSection(WATCHED)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  // Clear over the hero, frosted once the page scrolls, opaque behind the open menu.
  const surface = menuOpen
    ? 'border-line bg-canvas'
    : scrolled
      ? 'border-line bg-canvas/85 backdrop-blur-md'
      : 'border-transparent'

  return (
    <header className={cx('sticky top-0 z-40 border-b transition-colors duration-300', surface)}>
      <Container className="flex h-16 items-center gap-2">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 rounded-lg"
        >
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand font-display text-sm font-extrabold text-on-brand"
          >
            {profile.initials}
          </span>
          {/* On tablet widths the links need the room, so the monogram stands alone.
              The name stays in the page for screen readers, as the link's label. */}
          <span className="truncate font-display font-bold text-ink md:max-lg:sr-only">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Primary" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  className={cx(
                    'rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                    active === item.id ? 'bg-subtle text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-2">
          <ThemeToggle />
          <div className="hidden sm:block">
            <ButtonLink href={cvHref} download variant="primary" size="sm">
              <Download size={16} aria-hidden="true" /> Download CV
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-ink transition-colors hover:bg-subtle md:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <div id="mobile-nav" hidden={!menuOpen} className="border-t border-line md:hidden">
        <Container className="py-3">
          <nav aria-label="Primary">
            <ul className="grid gap-1">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={cx(
                      'block rounded-xl px-3 py-3 text-base font-semibold transition-colors',
                      active === item.id ? 'bg-subtle text-ink' : 'text-ink hover:bg-subtle',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </header>
  )
}
