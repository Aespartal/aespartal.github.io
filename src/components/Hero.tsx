import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CodeXml,
  Copy,
  Mail,
  MapPin,
} from 'lucide-react'
import type { PortfolioContent } from '../types/portfolio'

type CopyStatus = 'idle' | 'copied' | 'failed'

interface HeroProps {
  content: PortfolioContent
  copyStatus: CopyStatus
  onCopyEmail: () => void
}

export function Hero({ content, copyStatus, onCopyEmail }: HeroProps) {
  const [copyFocused, setCopyFocused] = useState(false)
  const copyMessage =
    copyStatus === 'copied'
      ? content.hero.copiedEmail
      : copyStatus === 'failed'
        ? content.hero.copyEmailFailed
        : ''

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-identity">
          <p className="hero-location">
            <MapPin aria-hidden="true" size={15} strokeWidth={1.7} />
            {content.hero.location}
          </p>
          <h1 id="hero-title">{content.hero.name}</h1>
          <p className="hero-role">{content.hero.role}</p>
          <p className="hero-summary">{content.hero.summary}</p>
          <div className="hero-links">
            <a
              href="https://github.com/Aespartal"
              target="_blank"
              rel="noreferrer"
              aria-label={content.hero.githubLabel}
            >
              <CodeXml aria-hidden="true" size={17} strokeWidth={1.7} />
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
            <a
              href="https://www.linkedin.com/in/alejandro-espartal-8b783678"
              target="_blank"
              rel="noreferrer"
              aria-label={content.hero.linkedinLabel}
            >
              <BriefcaseBusiness aria-hidden="true" size={17} strokeWidth={1.7} />
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
            <a href={`mailto:${content.hero.email}`}>
              <Mail aria-hidden="true" size={17} strokeWidth={1.7} />
              <span>{content.hero.email}</span>
            </a>
            <button
              className="copy-email print:hidden"
              type="button"
              onClick={onCopyEmail}
              onFocus={() => setCopyFocused(true)}
              onBlur={() => setCopyFocused(false)}
              aria-label={content.hero.copyEmail}
              title={content.hero.copyEmail}
            >
              {copyStatus === 'copied' ? (
                <Check aria-hidden="true" size={16} />
              ) : (
                <Copy aria-hidden="true" size={16} />
              )}
            </button>
          </div>
          <p
            className="copy-feedback"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {copyMessage || (copyFocused ? content.hero.copyEmail : '')}
          </p>
        </div>
        <aside className="hero-record" aria-label={content.labels.professionalExperience}>
          <div className="record-heading">
            <span>{content.labels.professionalExperience}</span>
            <ArrowDown aria-hidden="true" size={15} strokeWidth={1.6} />
          </div>
          <a className="record-company" href="#experience">
            <span className="record-mark" aria-hidden="true">
              N
            </span>
            <span>
              <strong>{content.experience.company}</strong>
              <small>{content.experience.location}</small>
            </span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <div className="record-timeline">
            <span className="timeline-rule" aria-hidden="true" />
            <div className="timeline-row">
              <span className="timeline-dot" aria-hidden="true" />
              <span className="mono-label">{content.experience.currentPeriod}</span>
              <span>{content.experience.currentRole}</span>
            </div>
            <div className="timeline-row timeline-row-secondary">
              <span className="timeline-dot" aria-hidden="true" />
              <span className="mono-label">{content.experience.internshipPeriod}</span>
              <span>{content.experience.internshipRole}</span>
            </div>
          </div>
          <a className="record-more" href="#experience">
            {content.nav.experience}
            <ArrowDown aria-hidden="true" size={14} />
          </a>
        </aside>
      </div>
      <div className="hero-bottomline">
        <span>{content.hero.eyebrow}</span>
        <span className="mono-label">CV / FULL STACK</span>
      </div>
    </section>
  )
}
