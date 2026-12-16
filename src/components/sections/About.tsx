import portrait from '../../assets/faisal.jpg'
import { profile } from '../../data/profile.ts'
import { Icon } from '../Icon.tsx'
import { Rich } from '../Rich.tsx'

export function About() {
  const { about, awards, name } = profile

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Who I Am</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-avatar">
            <div className="avatar-ring">
              <div className="avatar-inner">
                <img
                  src={portrait}
                  alt={name}
                  className="avatar-photo"
                  width={800}
                  height={800}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="avatar-awards">
              {awards.map((award) => (
                <div key={award.title} className="award-chip">
                  <Icon name={award.icon} />
                  <div>
                    <strong>{award.title}</strong>
                    <span>{award.org}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <Rich text={paragraph} />
              </p>
            ))}

            <div className="about-stats">
              {about.stats.map((stat) => (
                <div key={stat.label} className="stat">
                  {/* The visible number counts up, so screen readers get the final value. */}
                  <span className="stat-num" aria-hidden="true">
                    {stat.value}
                  </span>
                  <span className="sr-only">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
