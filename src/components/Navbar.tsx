import { ArrowDownToLine } from 'lucide-react'
import type { Language, PortfolioContent } from '../types/portfolio'

interface NavbarProps {
  content: PortfolioContent
  language: Language
  onLanguageChange: (language: Language) => void
}

export function Navbar({
  content,
  language,
  onLanguageChange,
}: NavbarProps) {
  return (
    <header className="portfolio-nav print:hidden">
      <div className="nav-inner">
        <a className="nav-monogram" href="#top" aria-label={content.hero.name}>
          AE
        </a>
        <nav className="nav-links" aria-label={content.nav.navigationLabel}>
          <a href="#experience">{content.nav.experience}</a>
          <a href="#projects">{content.nav.projects}</a>
          <a href="#skills">{content.nav.skills}</a>
          <a href="#education">{content.nav.education}</a>
          <a href="#contact">{content.nav.contact}</a>
        </nav>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label={content.nav.language}>
            {(['es', 'en'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => onLanguageChange(option)}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            className="print-action"
            type="button"
            onClick={() => window.print()}
          >
            <ArrowDownToLine aria-hidden="true" size={15} strokeWidth={1.7} />
            <span>{content.nav.download}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
