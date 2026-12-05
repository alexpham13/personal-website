import { useEffect, useRef, useState } from 'react'
import { contactOptions, profile, sectionIds, sections, originsProject, labProjects, type LabProjectId, type SectionId } from './portfolioData'
import { ProjectLinks } from './ProjectLinks'
import { drawTitle, HEIGHT, WIDTH } from './game/art'
import { drawStation } from './game/lab/art'
import seatedSprite from './assets/characters/seated.png'
import './Portfolio.css'

const navigation: Record<SectionId, string> = {
  about: 'About',
  projects: 'Projects',
  experience: 'Experience',
  education: 'Education',
  achievements: 'Achievements',
  contact: 'Contact',
}

const publicSections = sectionIds.filter((id) => id !== 'achievements' ||
  sections.achievements.entries.some((entry) => !entry.pending))
const sectionsFromBottom = [...publicSections].reverse()
const portraitAlt = 'Pixel-art Alex sitting by the lake at sunset'

function ProfileLinks() {
  return (
    <ul className="profile-links">
      {contactOptions.map(({ label, href, external }) => (
        <li key={label}><a href={href} target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}>{external ? label : profile.email}</a></li>
      ))}
    </ul>
  )
}

export function ResumeLink({ download = false }: { download?: boolean }) {
  return download
    ? <a href={profile.resumeUrl} download="Alex-Pham-Resume.pdf">Download résumé</a>
    : <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé</a>
}

export function PortfolioContent({ section, hidePending = false }: { section: SectionId; hidePending?: boolean }) {
  return (
    <>
      {section !== 'contact' && <ul className="portfolio-entries">
        {sections[section].entries.filter((entry) => !hidePending || !entry.pending).map((entry) => (
          <li key={entry.title}>
            <h3>{entry.organization ?? entry.title}</h3>
            {entry.organization && <p className="entry-note">{entry.title}{entry.dates && ` · ${entry.dates}`}</p>}
            {entry.detail && <p>{entry.detail}</p>}
            {entry.note && <p className="entry-note">{entry.note}</p>}
            {entry.contributions && <ul className="experience-contributions">{entry.contributions.map((item) => <li key={item}>{item}</li>)}</ul>}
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

function PortfolioArt({ project }: { project?: LabProjectId }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const context = canvas.current?.getContext('2d')
    if (!context) return
    context.clearRect(0, 0, context.canvas.width, context.canvas.height)
    if (project) drawStation(context, project)
    else drawTitle(context)
  }, [project])

  return <canvas ref={canvas} width={project ? 48 : WIDTH} height={project ? 38 : HEIGHT} aria-hidden="true" />
}

export function Portfolio({ onPlay, returning }: { onPlay: () => void; returning: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const header = useRef<HTMLElement>(null)
  const [active, setActive] = useState<SectionId | null>(null)
  const education = sections.education.entries.find((entry) => !entry.tags && !entry.pending)
  const skills = sections.education.entries.filter((entry) => entry.tags?.length && !entry.pending)
  const projects = Object.entries(labProjects) as [LabProjectId, (typeof labProjects)[LabProjectId]][]
  const playLabel = returning ? 'Return to Game' : 'Explore Origins'

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    function updateCurrentSection() {
      const threshold = (header.current?.getBoundingClientRect().bottom ?? 0) + 32
      const current = sectionsFromBottom.find((id) =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= threshold)
      const atBottom = window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : current ?? null)
    }
    updateCurrentSection()
    window.addEventListener('scroll', updateCurrentSection, { passive: true })
    window.addEventListener('resize', updateCurrentSection)
    return () => {
      window.removeEventListener('scroll', updateCurrentSection)
      window.removeEventListener('resize', updateCurrentSection)
    }
  }, [])

  return (
    <main className="portfolio-page" id="portfolio-top">
      <a className="portfolio-skip-link" href="#about">Skip to content</a>
      <header className="portfolio-top" ref={header}>
        <div className="portfolio-bar portfolio-shell">
          <a className="portfolio-wordmark" href="#portfolio-top">{profile.name}<small>{profile.series}</small></a>
          <nav className="portfolio-nav" aria-label="Portfolio sections">
            {publicSections.map((id) => <a key={id} href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}>{navigation[id]}</a>)}
          </nav>
          <button className="portfolio-play" onClick={onPlay}>{playLabel}</button>
        </div>
      </header>
      <div className="portfolio-shell">
        <section className="portfolio-hero" aria-label="Introduction">
          <div className="portfolio-hero-copy">
            <h1 ref={heading} tabIndex={-1}>Hi, I’m Alex!</h1>
            {profile.titleIntroduction.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="portfolio-actions">
              <a className="portfolio-primary" href="#projects">View projects</a>
              <button className="portfolio-play" onClick={onPlay}>{playLabel}</button>
            </div>
            <div className="portfolio-hero-links">
              {profile.links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
              {profile.linkedIn && <a href={profile.linkedIn}>LinkedIn</a>}
              <ResumeLink />
              <ResumeLink download />
            </div>
          </div>
          <div className="portfolio-hero-art">
            <PortfolioArt />
            <img src={seatedSprite} width="34" height="43" alt={portraitAlt} />
          </div>
        </section>
        <section className="portfolio-section portfolio-about" id="about" tabIndex={-1} aria-labelledby="about-heading">
          <h2 id="about-heading">About me</h2>
          <div>
            {sections.about.entries.filter((entry) => !entry.pending && ['Career goals', 'Availability'].includes(entry.title))
              .map((entry) => <p key={entry.title}>{entry.detail}</p>)}
          </div>
        </section>
        <section className="portfolio-section" id="projects" tabIndex={-1} aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          <div className="portfolio-projects">
            {[...projects, ['origins', originsProject] as const].map(([id, project]) => (
              <article className={`portfolio-project${id === 'interntrack' ? ' portfolio-project--featured' : ''}`} key={id}>
                <div className={`portfolio-project-art portfolio-project-art--${id}`}>
                  <PortfolioArt project={id === 'origins' ? undefined : id} />
                </div>
                <div className="portfolio-project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.story}</p>
                  <TechnologyTags tags={project.tags} />
                  <ProjectLinks repository={project.repository} demo={project.link?.href} />
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="portfolio-section" id="experience" tabIndex={-1} aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <ol className="portfolio-timeline">
            {sections.experience.entries.filter((entry) => !entry.pending).map((entry) => (
              <li key={entry.title}>
                {entry.dates && <p className="portfolio-date">{entry.dates}</p>}
                <h3>{entry.title}</h3>
                {entry.organization && <p>{entry.organization}</p>}
                <p>{entry.detail}</p>
                {entry.contributions && <ul className="experience-contributions">{entry.contributions.map((item) => <li key={item}>{item}</li>)}</ul>}
                {entry.tags && <TechnologyTags tags={entry.tags} />}
              </li>
            ))}
          </ol>
        </section>
        <section className="portfolio-section" id="education" tabIndex={-1} aria-labelledby="education-heading">
          <h2 id="education-heading">Education & skills</h2>
          <div className="portfolio-study">
            {education && <div className="portfolio-education">
              <span aria-hidden="true" className="portfolio-lsu">LSU</span>
              <h3>{education.detail.split(' · ')[0]}</h3>
              <p>{education.detail.split(' · ')[1]}</p>
              {education.note && <p>{education.note}</p>}
            </div>}
            <div className="portfolio-skills">
              {sections.education.entries.filter((entry) => entry !== education && !entry.tags && !entry.pending)
                .map((entry) => <div key={entry.title}><h3>{entry.title}</h3><p>{entry.detail}</p></div>)}
              {skills.map((entry) => <div key={entry.title}>
                <h3>{entry.title}</h3>
                {entry.tags && <TechnologyTags tags={entry.tags} />}
              </div>)}
            </div>
          </div>
        </section>
        {publicSections.includes('achievements') && <section className="portfolio-section" id="achievements" tabIndex={-1} aria-labelledby="achievements-heading">
          <h2 id="achievements-heading">Achievements</h2>
          <PortfolioContent section="achievements" hidePending />
        </section>}
      </div>
      <section className="portfolio-contact" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
        <div className="portfolio-shell">
          <h2 id="contact-heading">Let’s connect.</h2>
          <p>Have an internship opportunity or want to talk about something you’re building? I’d love to hear from you.</p>
          <ProfileLinks />
        </div>
      </section>
    </main>
  )
}

function TechnologyTags({ tags }: { tags: readonly string[] }) {
  return <ul className="portfolio-tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
}
