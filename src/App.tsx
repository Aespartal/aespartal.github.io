import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { ExperienceSection } from './components/ExperienceSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsEducationSection } from './components/SkillsEducationSection'
import { portfolioEn } from './data/portfolio.en'
import { portfolioEs } from './data/portfolio.es'
import type { Language, PortfolioContent } from './types/portfolio'
import './App.css'

const portfolioByLanguage: Record<Language, PortfolioContent> = {
  es: portfolioEs,
  en: portfolioEn,
}

function App() {
  const [language, setLanguage] = useState<Language>('es')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  )
  const copyResetTimer = useRef<number | null>(null)
  const content = portfolioByLanguage[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = content.meta.title

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (description) description.content = content.meta.description

    const socialDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    )
    if (socialDescription) socialDescription.content = content.meta.description

    const socialTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    )
    if (socialTitle) socialTitle.content = content.meta.title
  }, [content, language])

  useEffect(
    () => () => {
      if (copyResetTimer.current !== null) {
        window.clearTimeout(copyResetTimer.current)
      }
    },
    [],
  )

  async function handleCopyEmail() {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API is not available in this browser context')
      }
      await navigator.clipboard.writeText(content.hero.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }

    if (copyResetTimer.current !== null) {
      window.clearTimeout(copyResetTimer.current)
    }
    copyResetTimer.current = window.setTimeout(() => setCopyStatus('idle'), 2800)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        {content.nav.skipToContent}
      </a>
      <Navbar
        content={content}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main
        className="page-shell mx-auto w-full max-w-[1320px] px-5"
        id="main-content"
      >
        <Hero
          content={content}
          copyStatus={copyStatus}
          onCopyEmail={handleCopyEmail}
        />
        <ExperienceSection content={content} />
        <ProjectsSection content={content} />
        <SkillsEducationSection content={content} />

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-copy">
            <h2 id="contact-title">{content.contact.title}</h2>
            <p>{content.contact.description}</p>
          </div>
          <a className="contact-email" href={`mailto:${content.hero.email}`}>
            <span>{content.hero.email}</span>
            <span className="contact-email-action">
              {content.contact.emailAction}
              <ArrowUp aria-hidden="true" size={16} />
            </span>
          </a>
        </section>

        <footer className="site-footer">
          <span>{content.footer.statement}</span>
          <span>{content.footer.copyright}</span>
          <a className="back-to-top print:hidden" href="#top">
            {content.labels.backToTop}
            <ArrowUp aria-hidden="true" size={14} />
          </a>
        </footer>
      </main>
    </>
  )
}

export default App
