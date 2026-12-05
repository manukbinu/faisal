import { ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../../data/profile.ts'
import { useTiltParallax } from '../../hooks/useTiltParallax.ts'
import { cx } from '../../lib/ui.ts'
import { Section } from '../layout/Section.tsx'
import { Chip } from '../ui/Chip.tsx'
import { Reveal } from '../ui/Reveal.tsx'

// Newest first, whatever order the data file lists them in.
const jobs = [...profile.experience].sort((a, b) => b.start - a.start)

// How many roles start expanded. The rest open on tap.
const OPEN_BY_DEFAULT = 2

function Tag({ tone, children }: { tone: 'accent' | 'brand'; children: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tone === 'accent' ? 'bg-accent-soft text-accent' : 'bg-subtle text-brand',
      )}
    >
      {children}
    </span>
  )
}

function Years({ start, end }: { start: number; end: number | null }) {
  return (
    <>
      <time dateTime={String(start)}>{start}</time>
      {' – '}
      {end === null ? 'Present' : <time dateTime={String(end)}>{end}</time>}
    </>
  )
}

/**
 * The timeline of employers. Each card tilts in 3D (towards the pointer with a
 * mouse, and briefly while the page scrolls) and its layers slide against each
 * other for depth: see hooks/useTiltParallax.ts and the .tilt-* rules in
 * index.css. tilt-near marks a layer that floats above the card, tilt-far the
 * large year numeral that sits behind the text.
 */
export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  useTiltParallax(listRef)

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I’ve worked"
      intro={profile.experienceIntro}
    >
      <ol
        ref={listRef}
        className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[5px] before:w-px before:bg-line"
      >
        {jobs.map((job, index) => (
          <li key={`${job.company}-${job.start}`} className="relative pl-7 sm:pl-10">
            <span
              aria-hidden="true"
              className={cx(
                'absolute top-7 left-0 size-[11px] rounded-full ring-4 ring-canvas',
                job.end === null ? 'bg-accent-fill' : 'bg-brand',
              )}
            />
            <Reveal>
              {/* The zone stays still and tracks the pointer; the card inside it tilts. */}
              <div className="tilt-zone">
                <div className="tilt-card relative rounded-2xl">
                  <details
                    open={index < OPEN_BY_DEFAULT ? true : undefined}
                    className="group rounded-2xl border border-line bg-surface shadow-card"
                  >
                    {/* A summary may only hold phrasing content, hence the spans. */}
                    <summary className="relative isolate flex list-none items-start gap-3 overflow-hidden rounded-2xl p-5 sm:gap-4 sm:p-6">
                      <span
                        aria-hidden="true"
                        className="tilt-far pointer-events-none absolute top-1/2 right-10 -z-10 -mt-[0.5em] font-display text-6xl leading-none font-extrabold tracking-tighter text-ink/5 select-none sm:right-20 sm:text-7xl"
                      >
                        {job.start}
                      </span>
                      <span className="tilt-near min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                          <span className="font-display text-lg font-bold text-ink">
                            {job.company}
                          </span>
                          {job.end === null && <Tag tone="accent">Current</Tag>}
                          {job.uae && <Tag tone="brand">UAE</Tag>}
                        </span>
                        {job.role && (
                          <span className="mt-0.5 block font-medium text-ink">{job.role}</span>
                        )}
                        {/* Phones: the years sit under the name. Wider screens: on the right. */}
                        <span className="mt-1.5 block text-sm font-semibold text-muted tabular-nums sm:hidden">
                          <Years start={job.start} end={job.end} />
                        </span>
                        <span className="mt-1 block text-sm text-muted">{job.place}</span>
                      </span>
                      <span className="tilt-near hidden shrink-0 pt-1 text-sm font-semibold whitespace-nowrap text-muted tabular-nums sm:block">
                        <Years start={job.start} end={job.end} />
                      </span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="mt-1.5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>

                    <div className="border-t border-line px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                      <ul className="space-y-2.5 text-[0.9375rem] leading-relaxed text-muted">
                        {job.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="relative pl-5 before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-accent-fill"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                      {job.tech.length > 0 && (
                        <ul className="tilt-near mt-5 flex flex-wrap gap-2">
                          {job.tech.map((tech) => (
                            <li key={tech}>
                              <Chip>{tech}</Chip>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </details>
                  <span aria-hidden="true" className="tilt-glare" />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
