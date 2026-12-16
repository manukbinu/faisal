import { profile } from '../../data/profile.ts'
import { Icon } from '../Icon.tsx'
import { Tilt } from '../Tilt.tsx'

/**
 * Awards and highlights. The reference design features a LinkedIn post in the
 * left card; Faisal's CV has none, so his certifications take that place.
 */
export function Recognition() {
  const { awards, certifications, certificationTags } = profile

  return (
    <section id="recognition" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Recognition</span>
          <h2 className="section-title">Awards &amp; Highlights</h2>
        </div>

        <div className="recognition-grid">
          <Tilt className="linkedin-post-card cert-card">
            <div className="lp-header">
              <div className="lp-brand">
                <div className="lp-logo">
                  <Icon name="certificate" />
                </div>
                <div>
                  <span className="lp-company">Certifications</span>
                  <span className="lp-meta">
                    {certifications.length} completed &middot; Web development fundamentals
                  </span>
                </div>
              </div>
              <span className="lp-badge">
                <Icon name="star" /> Featured
              </span>
            </div>

            <ul className="cert-list">
              {certifications.map((certification) => (
                <li key={certification.title}>
                  <h3>{certification.title}</h3>
                  {certification.issuer && <p className="cert-issuer">{certification.issuer}</p>}
                  <p>{certification.topics}</p>
                  {certification.url && (
                    <p>
                      <a href={certification.url} target="_blank" rel="noopener noreferrer">
                        View certificate
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="lp-tags">
              {certificationTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </Tilt>

          <div className="award-cards">
            {awards.map((award) => (
              <Tilt key={award.title} className="award-card">
                <div className={`award-icon ${award.tone}`}>
                  <Icon name={award.icon} />
                </div>
                <div className="award-info">
                  <h3>{award.title}</h3>
                  <p>{award.detail}</p>
                  <span className="award-company">
                    <Icon name="building" /> {award.org}
                  </span>
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
