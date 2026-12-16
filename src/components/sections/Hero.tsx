import { Fragment } from 'react'
import portrait from '../../assets/faisal.jpg'
import { profile } from '../../data/profile.ts'
import { cvHref, gmailCompose, telHref, whatsappHref } from '../../lib/links.ts'
import { Icon } from '../Icon.tsx'
import { MagneticLink } from '../MagneticLink.tsx'
import { Rich } from '../Rich.tsx'

const { hero, name, shortName } = profile

/**
 * The opening screen: name, titles and calls to action on the left, the photo
 * in its glowing ring on the right. The particle canvas, entrance sequence and
 * mouse parallax are added by effects/effects.ts.
 */
export function Hero({ onOpenJourney }: { onOpenJourney: () => void }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow glow-1" />
        <div className="hero-glow glow-2" />
      </div>

      <div className="hero-split">
        <div className="hero-content">
          <p className="hero-greeting">{hero.greeting}</p>
          <h1 className="hero-name">{name}</h1>
          <h2 className="hero-title">
            {hero.titles.map((title, index) => (
              <Fragment key={title}>
                {index > 0 && <span className="title-sep"> &middot; </span>}
                <span className={index === 0 ? 'typing-text' : undefined}>{title}</span>
              </Fragment>
            ))}
          </h2>
          <p className="hero-sub">
            <Rich text={hero.intro} />
          </p>

          <div className="hero-badges">
            {hero.badges.map((badge) => (
              <span key={badge.text} className="badge">
                <Icon name={badge.icon} /> {badge.text}
              </span>
            ))}
          </div>

          {/* On phones these sit in a grid: Get In Touch on top, the rest in pairs. */}
          <div className="hero-actions">
            <button type="button" onClick={onOpenJourney} className="btn btn-journey">
              <Icon name="compass" /> Explore My Journey
            </button>
            <MagneticLink
              href={gmailCompose(`Hello ${shortName}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Icon name="envelope" /> Get In Touch
            </MagneticLink>
            <a href={cvHref} download className="btn btn-outline">
              <Icon name="download" /> Download CV
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-whatsapp"
            >
              <Icon name="whatsapp" /> WhatsApp
            </a>
            <a href={telHref} className="btn btn-outline">
              <Icon name="phone" /> Call
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-ring">
            <div className="hero-photo-inner">
              <img
                src={portrait}
                alt={name}
                className="hero-photo"
                width={800}
                height={800}
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="hero-chip chip-top">
            <Icon name={hero.chips[0].icon} />
            <span>{hero.chips[0].text}</span>
          </div>
          <div className="hero-chip chip-bottom">
            <Icon name={hero.chips[1].icon} />
            <span>{hero.chips[1].text}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
