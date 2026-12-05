import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile.ts'
import { Container } from './Container.tsx'

// Read once when the page loads, so rendering stays pure.
const year = new Date().getFullYear()

export function Footer() {
  return (
    // Extra bottom padding on phones keeps the footer clear of the action bar.
    <footer className="border-t border-line pt-8 pb-28 md:pb-8">
      <Container className="flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
        <p>
          © {year} {profile.name}
        </p>
        <p>Built with React and Tailwind CSS</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md font-semibold text-ink underline-offset-4 hover:underline"
        >
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  )
}
