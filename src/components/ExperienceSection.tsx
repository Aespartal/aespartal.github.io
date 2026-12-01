import { ArrowUpRight } from 'lucide-react'
import type { PortfolioContent } from '../types/portfolio'

interface ExperienceSectionProps {
  content: PortfolioContent
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <section
      className="content-section experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <h2 id="experience-title">{content.experience.title}</h2>
        <span className="section-aside">{content.experience.location}</span>
      </div>

      <article className="employer-record">
        <div className="employer-heading">
          <div>
            <h3>{content.experience.company}</h3>
            <p>{content.experience.location}</p>
          </div>
          <span className="mono-label employer-period">
            {content.experience.currentPeriod}
          </span>
        </div>

        <div className="role-record">
          <div className="role-meta">
            <span className="role-marker" aria-hidden="true" />
            <span className="mono-label">{content.experience.currentPeriod}</span>
          </div>
          <div>
            <h4>{content.experience.currentRole}</h4>
            <p className="role-context">{content.labels.present}</p>
          </div>
        </div>

        <div className="impact-heading">
          <span>{content.experience.impactLabel}</span>
          <span className="mono-label">ANGULAR · REACT · JAVA · NODE.JS</span>
        </div>

        <div className="impact-list">
          {content.experience.blocks.map((block) => (
            <article className="impact-block" key={block.title}>
              <h4>{block.title}</h4>
              <ul>
                {block.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="role-record internship-record">
          <div className="role-meta">
            <span className="role-marker role-marker-muted" aria-hidden="true" />
            <span className="mono-label">{content.experience.internshipPeriod}</span>
          </div>
          <div className="internship-content">
            <h4>{content.experience.internshipRole}</h4>
            <p className="role-context">
              {content.experience.internshipDetail} · {content.experience.company}
            </p>
          </div>
        </div>
      </article>

      <div className="previous-experience">
        <div className="previous-heading">
          <h3>{content.experience.previousTitle}</h3>
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
        </div>
        <ul className="previous-list">
          {content.experience.previous.map((item) => (
            <li className="previous-item" key={`${item.period}-${item.role}`}>
              <span className="mono-label previous-period">{item.period}</span>
              <div className="previous-role">
                <strong>{item.role}</strong>
                <span>
                  {item.organization} · {item.location}
                  {item.detail ? ` · ${item.detail}` : ''}
                </span>
              </div>
              <span className="previous-type">{content.labels.technicalPractice}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
