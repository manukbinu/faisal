import type { ReactNode } from 'react'
import { Reveal } from '../ui/Reveal.tsx'
import { Container } from './Container.tsx'

interface SectionProps {
  /** Anchor id, used by the navigation links. */
  id: string
  /** Small label above the title. */
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
}

/** A page section with a consistent heading block and spacing. */
export function Section({ id, eyebrow, title, intro, children }: SectionProps) {
  const headingId = `${id}-title`

  return (
    <section id={id} aria-labelledby={headingId} className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <p className="text-sm font-semibold tracking-wider text-accent uppercase">{eyebrow}</p>
          <h2
            id={headingId}
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-balance text-ink sm:text-4xl"
          >
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  )
}
