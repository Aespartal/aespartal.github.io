import type { PortfolioContent } from '../types/portfolio'

interface ProjectsSectionProps {
  content: PortfolioContent
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section
      className="content-section projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <div>
          <h2 id="projects-title">{content.projects.title}</h2>
          <p className="section-description">{content.projects.description}</p>
        </div>
        <span className="section-aside">{content.projects.eyebrow}</span>
      </div>

      <div className="project-list">
        {content.projects.items.map((project) => (
          <article className="project-case" key={project.name}>
            <div className="project-heading">
              <div>
                <h3>{project.name}</h3>
                <p className="project-category">{project.category}</p>
              </div>
              <span className="case-label">{content.projects.caseStudyLabel}</span>
            </div>

            <div className="project-content">
              <div className="project-overview">
                <p className="project-summary">{project.summary}</p>
                <h4>{content.projects.architectureLabel}</h4>
                <p>{project.architecture}</p>
                {project.proof && (
                  <p className="project-proof mono-label">{project.proof}</p>
                )}
              </div>

              <div className="project-decisions">
                <h4>{content.projects.decisionsLabel}</h4>
                <ul>
                  {project.technicalDecisions.map((decision) => (
                    <li key={decision}>{decision}</li>
                  ))}
                </ul>
                <h4 className="stack-heading">{content.projects.stackLabel}</h4>
                <ul className="stack-list" aria-label={content.projects.stackLabel}>
                  {project.stack.map((technology) => (
                    <li className="mono-label" key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
