import type { PortfolioContent } from '../types/portfolio'

interface SkillsEducationSectionProps {
  content: PortfolioContent
}

export function SkillsEducationSection({
  content,
}: SkillsEducationSectionProps) {
  return (
    <>
      <section
        className="content-section skills-section"
        id="skills"
        aria-labelledby="skills-title"
      >
        <div className="section-heading">
          <h2 id="skills-title">{content.skills.title}</h2>
          <span className="section-aside">{content.skills.eyebrow}</span>
        </div>
        <div className="skill-domains">
          {content.skills.groups.map((group) => (
            <article className="skill-domain" key={group.domain}>
              <h3>{group.domain}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li className="mono-label" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section
        className="content-section education-section"
        id="education"
        aria-labelledby="education-title"
      >
        <div className="education-layout">
          <div>
            <div className="section-heading">
              <h2 id="education-title">{content.education.title}</h2>
            </div>
            <ol className="education-list">
              {content.education.items.map((item) => (
                <li className="education-item" key={item.title}>
                  <span className="mono-label education-period">{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.institution}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="language-panel" aria-labelledby="languages-title">
            <div className="section-heading">
              <h2 id="languages-title">{content.languages.title}</h2>
            </div>
            <ul className="language-list">
              {content.languages.items.map((item) => (
                <li className="language-item" key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.level}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}
