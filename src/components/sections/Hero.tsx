import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import portrait from '../../assets/faisal.jpg'
import { profile, type Fact } from '../../data/profile.ts'
import { cvHref, linkedinHref, mailHref, telHref, whatsappHref } from '../../lib/links.ts'
import { cx } from '../../lib/ui.ts'
import { Container } from '../layout/Container.tsx'
import { ButtonLink } from '../ui/ButtonLink.tsx'
import { CountUp } from '../ui/CountUp.tsx'
import { LinkedInIcon, WhatsAppIcon } from '../ui/icons.tsx'
import { Reveal } from '../ui/Reveal.tsx'
import { StatusPill } from '../ui/StatusPill.tsx'

type Tile = Fact & { highlight?: boolean }

// While he is open to work, availability gets a tile of its own.
const tiles: Tile[] = profile.openToWork
  ? [...profile.facts, { value: 'Now', label: profile.availability, highlight: true }]
  : profile.facts

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-backdrop" />
      <div aria-hidden="true" className="hero-grid" />

      <Container className="relative pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:gap-16">
          {/* The hero text is not animated, so it paints at once. */}
          <div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
              {/* The CV photo is only 161×208 px, so it stays avatar-sized. */}
              <img
                src={portrait}
                width={161}
                height={208}
                alt={`Portrait of ${profile.name}`}
                fetchPriority="high"
                decoding="async"
                className={cx(
                  'size-22 rounded-full object-cover object-[50%_18%] ring-2 ring-offset-4 ring-offset-canvas sm:size-24',
                  profile.openToWork ? 'ring-accent-fill' : 'ring-line',
                )}
              />
              {profile.openToWork && (
                <StatusPill label="Open to work" detail={profile.availability} />
              )}
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-balance text-ink sm:text-6xl"
            >
              {profile.name}
            </h1>
            <p className="mt-3 font-display text-xl font-bold text-balance text-brand sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted">
              {profile.pitch}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-muted">
              <MapPin size={16} aria-hidden="true" className="shrink-0 text-accent" />
              {profile.location}
            </p>

            {/* A tidy 2×2 block until there is room for all four in a row. */}
            <div
              id="hero-actions"
              className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md xl:flex xl:max-w-none xl:flex-wrap"
            >
              <ButtonLink href={whatsappHref} external variant="whatsapp" size="lg">
                <WhatsAppIcon size={20} /> WhatsApp
              </ButtonLink>
              <ButtonLink href={telHref} variant="primary" size="lg">
                <Phone size={18} aria-hidden="true" /> Call
              </ButtonLink>
              <ButtonLink href={mailHref} variant="outline" size="lg">
                <Mail size={18} aria-hidden="true" /> Email me
              </ButtonLink>
              <ButtonLink href={cvHref} download variant="outline" size="lg">
                <Download size={18} aria-hidden="true" /> Download CV
              </ButtonLink>
            </div>

            <p className="mt-5">
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-brand underline-offset-4 hover:underline"
              >
                <LinkedInIcon size={18} />
                LinkedIn profile
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>

          <Reveal>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className="flex flex-col-reverse justify-end rounded-2xl border border-line bg-surface p-5 shadow-card"
                >
                  <dt className="mt-1 text-sm leading-snug text-muted">{tile.label}</dt>
                  <dd
                    className={cx(
                      'font-display text-4xl font-extrabold tracking-tight tabular-nums',
                      tile.highlight ? 'text-accent' : 'text-ink',
                    )}
                  >
                    <CountUp value={tile.value} from={tile.countFrom} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
