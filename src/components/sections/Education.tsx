import { profile } from '../../data/profile.ts'
import { Icon } from '../Icon.tsx'
import { Tilt } from '../Tilt.tsx'

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Background</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="edu-grid">
          {profile.education.map((entry) => (
            <Tilt key={entry.title} className="edu-card">
              <div className="edu-icon">
                <Icon name="graduation" />
              </div>
              <div className="edu-body">
                <h3>{entry.title}</h3>
                <p className="edu-institute">
                  <Icon name="school" /> {entry.school}
                </p>
                <p className="edu-year">
                  <Icon name="calendar" /> {entry.years}
                </p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
