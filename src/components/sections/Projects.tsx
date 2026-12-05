import { profile } from '../../data/profile.ts'
import { Icon } from '../Icon.tsx'
import { Tilt } from '../Tilt.tsx'

export function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Key Projects</h2>
        </div>

        <div className="projects-grid">
          {profile.projects.map((project) => (
            <Tilt key={project.name} className="project-card">
              <div className="project-icon">
                <Icon name={project.icon} />
              </div>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="project-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>
                    <Icon name="check" /> {bullet}
                  </li>
                ))}
              </ul>
              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
