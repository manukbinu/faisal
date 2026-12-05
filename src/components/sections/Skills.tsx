import type { CSSProperties } from 'react'
import { profile, type TagGroup, type TechSkill } from '../../data/profile.ts'
import { Icon, Logo } from '../Icon.tsx'
import { Tilt } from '../Tilt.tsx'

const { skills } = profile

// The skill cards, grouped under their category in the order the content lists them.
const categories = skills.tech.reduce<Array<{ category: string; skills: TechSkill[] }>>(
  (groups, skill) => {
    const group = groups.find((entry) => entry.category === skill.category)
    if (group) group.skills.push(skill)
    else groups.push({ category: skill.category, skills: [skill] })
    return groups
  },
  [],
)

function TagCloud({ group }: { group: TagGroup }) {
  return (
    <div className="skills-block">
      <h3 className="skills-subtitle">
        <Icon name={group.icon} /> {group.title}
      </h3>
      <div className="tag-cloud">
        {group.items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">Skills &amp; Expertise</h2>
        </div>

        <TagCloud group={skills.lead} />

        {categories.map((group) => (
          <div key={group.category} className="skills-block">
            <h3 className="skills-subtitle">
              <Icon name="code" /> {group.category}
            </h3>
            <div className="skill-grid">
              {group.skills.map((skill) => (
                <Tilt key={skill.name} className="skill-card">
                  <div className="skill-icon">
                    {skill.logo ? (
                      <Logo name={skill.logo} title={skill.name} />
                    ) : (
                      <Icon name={skill.icon ?? 'code'} />
                    )}
                  </div>
                  <div className="skill-info">
                    <div className="skill-name-row">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.proficiency}%</span>
                    </div>
                    <div className="skill-bar">
                      {/* The bar fills when it scrolls into view (effects.ts reads data-target). */}
                      <div
                        className="skill-bar-fill"
                        data-target={skill.proficiency}
                        style={{ '--target': `${skill.proficiency}%` } as CSSProperties}
                      />
                    </div>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        ))}

        {skills.more.map((group) => (
          <TagCloud key={group.title} group={group} />
        ))}
      </div>
    </section>
  )
}
