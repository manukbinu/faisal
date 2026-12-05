import { profile } from '../../data/profile.ts'
import { cx } from '../../lib/cx.ts'
import { Icon } from '../Icon.tsx'

// Newest first, whatever order the content file lists them in.
const jobs = [...profile.experience].sort((a, b) => b.start - a.start)

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Career</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>

        <div className="timeline">
          {jobs.map((job) => {
            const current = job.end === null
            return (
              <div key={`${job.company}-${job.start}`} className="timeline-item">
                <div className={cx('timeline-dot', current && 'current')}>
                  <Icon name="briefcase" />
                </div>
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      {/* The CV gives no job titles, so the employer is the heading until one is added. */}
                      <h3 className="timeline-role">{job.role ?? job.company}</h3>
                      {job.role && (
                        <p className="timeline-company">
                          <Icon name="building" /> {job.company}
                        </p>
                      )}
                      <p className="timeline-place">
                        <Icon name="location" /> {job.place}
                      </p>
                    </div>
                    <span className={cx('timeline-period', current && 'current-badge')}>
                      <Icon name="calendar" /> {job.start} – {job.end ?? 'Present'}
                    </span>
                  </div>
                  <ul className="timeline-bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Icon name="chevron-right" /> {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
