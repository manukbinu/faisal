import { ArrowUpRight, BadgeCheck, GraduationCap, Trophy, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../../data/profile.ts'
import { Section } from '../layout/Section.tsx'
import { Reveal } from '../ui/Reveal.tsx'

function Panel({
  icon: Icon,
  title,
  delay,
  children,
}: {
  icon: LucideIcon
  title: string
  delay: number
  children: ReactNode
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"
          >
            <Icon size={20} />
          </span>
          <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
        </div>
        <ul className="mt-5 space-y-5">{children}</ul>
      </article>
    </Reveal>
  )
}

export function Recognition() {
  return (
    <Section
      id="recognition"
      eyebrow="Recognition"
      title="Awards, certifications and education"
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel icon={Trophy} title="Awards" delay={0}>
          {profile.awards.map((award) => (
            <li key={award.title}>
              <p className="font-semibold text-ink">
                {award.title}
                {award.year && <span className="tabular-nums"> · {award.year}</span>}
              </p>
              <p className="mt-0.5 text-sm font-medium text-brand">{award.org}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{award.detail}</p>
            </li>
          ))}
        </Panel>

        <Panel icon={BadgeCheck} title="Certifications" delay={80}>
          {profile.certifications.map((certification) => (
            <li key={certification.title}>
              <p className="font-semibold text-ink">{certification.title}</p>
              {certification.issuer && (
                <p className="mt-0.5 text-sm font-medium text-brand">{certification.issuer}</p>
              )}
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{certification.topics}</p>
              {certification.url && (
                <a
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  View certificate
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </Panel>

        <Panel icon={GraduationCap} title="Education" delay={160}>
          {profile.education.map((entry) => (
            <li key={entry.title}>
              <p className="font-semibold text-ink">{entry.title}</p>
              <p className="mt-0.5 text-sm font-medium text-brand">
                {entry.school}
                {entry.place && `, ${entry.place}`}
              </p>
              <p className="mt-1.5 text-sm text-muted tabular-nums">{entry.years}</p>
            </li>
          ))}
        </Panel>
      </div>
    </Section>
  )
}
