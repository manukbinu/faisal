import {
  BadgeCheck,
  CalendarCheck,
  Car,
  Languages,
  MapPin,
  Plane,
  type LucideIcon,
} from 'lucide-react'
import { profile } from '../../data/profile.ts'
import { Section } from '../layout/Section.tsx'
import { Reveal } from '../ui/Reveal.tsx'

interface Row {
  icon: LucideIcon
  label: string
  value: string
}

const languages = profile.languages
  .map((language) => `${language.name} (${language.level.toLowerCase()})`)
  .join(', ')

// A row with no value in profile.ts is simply not shown.
const rows: Row[] = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: Languages, label: 'Languages', value: languages },
  { icon: Car, label: 'Driving licence', value: profile.extras.drivingLicence },
  { icon: Plane, label: 'Travel', value: profile.extras.travel },
  {
    icon: CalendarCheck,
    label: 'Notice period',
    value: profile.openToWork ? profile.extras.noticePeriod : undefined,
  },
  { icon: BadgeCheck, label: 'Visa status', value: profile.visa },
].flatMap((row) => (row.value ? [{ ...row, value: row.value }] : []))

export function About() {
  const [lead, ...rest] = profile.about

  return (
    <Section id="about" eyebrow="About" title="About me">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <Reveal className="space-y-5 leading-relaxed text-pretty">
          <p className="text-xl text-ink">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="text-lg text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={100}>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface shadow-card">
            {rows.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4 p-5">
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"
                >
                  <Icon size={18} />
                </span>
                <p className="min-w-0">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="mt-0.5 block font-semibold text-ink">{value}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
