import { useEffect, useRef } from 'react'
import { profile, resumeDownload, sectionIds, sections, type SectionId } from './portfolioData'
import { ProjectLinks } from './ProjectLinks'
import './Portfolio.css'

const headings: Record<SectionId, string> = {
  about: 'About Me',
  projects: 'Featured Projects',
  experience: 'Work Experience',
  education: 'Education & Skills',
  achievements: 'Achievements',
  contact: 'Contact Information',
}

function ProfileLinks() {
  return (
    <ul className="profile-links">
      {profile.links.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
      <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
      <li><a href={profile.linkedIn}>LinkedIn</a></li>
    </ul>
  )
}

export function ResumeLink({ className, compact = false }: { className?: string; compact?: boolean }) {
  const resume = resumeDownload()
  return <a className={className} href={resume.href} download={resume.filename}>
    {compact ? 'Résumé' : 'Download Résumé'}{resume.draft && <span className="resume-draft"> · draft</span>}
  </a>
}

export function PortfolioContent({ section }: { section: SectionId }) {
  return (
    <>
      {section !== 'contact' && <ul className="portfolio-entries">
        {sections[section].entries.map((entry) => (
          <li key={entry.title}>
            <h3>{entry.title}</h3>
            {entry.detail && <p>{entry.detail}</p>}
            {entry.note && <p className="entry-note">{entry.note}</p>}
            {entry.tags && <ul className="portfolio-tags" aria-label={entry.title}>
              {entry.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>}
            <ProjectLinks repository={entry.repository} demo={entry.link?.href} />
          </li>
        ))}
      </ul>}
      {section === 'contact' && <ProfileLinks />}
    </>
  )
}

export function Portfolio({ onPlay }: { onPlay: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <main className="portfolio-page">
      <header className="portfolio-top">
        <a className="portfolio-wordmark" href="#portfolio-top">{profile.name}<small>{profile.series}</small></a>
        <button className="portfolio-play" onClick={onPlay}>Return to Origins Town</button>
      </header>
      <div className="portfolio-layout" id="portfolio-top">
        <section className="portfolio-hero" aria-label="Introduction">
          <h1 ref={heading} tabIndex={-1}>{profile.name}</h1>
          <p className="portfolio-headline">{profile.headline}</p>
          <p>{profile.introduction}</p>
          <div className="portfolio-actions">
            <a className="portfolio-primary" href="#projects">View projects</a>
            <ResumeLink className="portfolio-resume" />
          </div>
        </section>
        <nav className="portfolio-nav" aria-label="Portfolio sections">
          {sectionIds.map((id) => <a key={id} href={`#${id}`}>{sections[id].label}</a>)}
        </nav>
        {sectionIds.map((id) => (
          <section className="portfolio-section" id={id} key={id}>
            <h2>{headings[id]}</h2>
            <PortfolioContent section={id} />
          </section>
        ))}
      </div>
      <footer className="portfolio-bottom">
        <ProfileLinks />
        <ResumeLink />
      </footer>
    </main>
  )
}
