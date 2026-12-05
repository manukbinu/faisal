import {
  ArrowUpRight,
  Blocks,
  LayoutDashboard,
  MonitorSmartphone,
  type LucideIcon,
} from 'lucide-react'
import { profile, type WorkKind } from '../../data/profile.ts'
import { Section } from '../layout/Section.tsx'
import { Chip } from '../ui/Chip.tsx'
import { Reveal } from '../ui/Reveal.tsx'

const ICONS: Record<WorkKind, LucideIcon> = {
  app: LayoutDashboard,
  website: MonitorSmartphone,
  cms: Blocks,
}

export function Work() {
  // With nothing to show, the section (and its heading) is left out.
  if (profile.work.length === 0) return null

  return (
    <Section id="work" eyebrow="Work" title="Selected work" intro={profile.workIntro}>
      <div className="grid gap-4 md:grid-cols-3">
        {profile.work.map((item, index) => {
          const Icon = ICONS[item.kind]
          return (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition-transform duration-300 hover:-translate-y-1">
                {/* A screenshot appears here once `image` is set in profile.ts. */}
                {item.image && (
                  <img
                    src={`${import.meta.env.BASE_URL}${item.image}`}
                    alt={`Screenshot of ${item.title}`}
                    loading="lazy"
                    className="aspect-video w-full border-b border-line object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-on-brand"
                    >
                      <Icon size={20} />
                    </span>
                    <span className="text-sm font-semibold text-muted tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand">{item.context}</p>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Chip>{tag}</Chip>
                      </li>
                    ))}
                  </ul>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold text-brand underline-offset-4 hover:underline"
                    >
                      View project
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
