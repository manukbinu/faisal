import {
  ClipboardList,
  CodeXml,
  Globe,
  Megaphone,
  PenTool,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import { profile, type SkillGroupId } from '../../data/profile.ts'
import { useStackDepth } from '../../hooks/useStackDepth.ts'
import { Section } from '../layout/Section.tsx'
import { Chip } from '../ui/Chip.tsx'
import { Reveal } from '../ui/Reveal.tsx'

const ICONS: Record<SkillGroupId, LucideIcon> = {
  technical: CodeXml,
  design: PenTool,
  web: Globe,
  marketing: Megaphone,
  project: ClipboardList,
  team: Users,
}

const twoDigits = (value: number) => String(value).padStart(2, '0')

/**
 * Skill groups as a pile of cards: while you scroll, each card pins below the
 * header and the next one slides over it. The pinning is CSS (.stack-card in
 * index.css); useStackDepth shrinks and dims the cards underneath.
 */
export function Skills() {
  const listRef = useRef<HTMLUListElement>(null)
  useStackDepth(listRef)

  const total = twoDigits(profile.skills.length)

  return (
    <Section id="skills" eyebrow="Skills" title="What I work with">
      <ul ref={listRef} className="space-y-5">
        {profile.skills.map((group, index) => {
          const Icon = ICONS[group.id]
          return (
            // --stack-index sets how far down each card pins, so the edges of
            // the cards beneath stay visible. The <li> must stay a direct child
            // of the list for the pinning to work.
            <li
              key={group.id}
              className="stack-card"
              style={{ '--stack-index': index } as CSSProperties}
            >
              <Reveal>
                <article className="stack-card-body rounded-3xl border border-line bg-surface p-6 sm:p-8 md:grid md:min-h-56 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10">
                  <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-0">
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent"
                    >
                      <Icon size={22} />
                    </span>
                    <div className="md:mt-6">
                      <p aria-hidden="true" className="text-sm font-semibold text-muted tabular-nums">
                        {twoDigits(index + 1)} / {total}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-ink sm:text-2xl">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap content-start gap-2 md:mt-1">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <Chip>{skill}</Chip>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
