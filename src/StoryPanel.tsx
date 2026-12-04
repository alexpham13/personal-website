import { useEffect, useId, useRef } from 'react'
import type { Story } from './game/runtime'
import { ProjectLinks } from './ProjectLinks'
import { ResumeLink } from './Portfolio'
import { labProjects, officeExperience, profile } from './portfolioData'

export function StoryPanel({ story, onClose, showLinks = false }: {
  story: Story
  onClose: () => void
  showLinks?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const id = useId()
  const experience = story.experience && officeExperience[story.experience]
  const project = story.project && labProjects[story.project]

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    heading.current?.focus()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className={`story-panel${showLinks ? ' story-panel--intro' : project ? ' story-panel--project' : experience ? ' story-panel--experience' : ''}`} aria-labelledby={id}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === dialog.current) onClose() }}>
      <div className="story-panel-inner">
        <header className="game-panel-heading">
          <h2 id={id} ref={heading} tabIndex={-1}>{story.title}</h2>
          <button type="button" className="game-panel-close" aria-label="Close" onClick={onClose} />
        </header>
        {experience && <p className="story-experience-role">
          {experience.title}{` · ${experience.dates}`}
        </p>}
        {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {project && <>
          <ul className="story-project-tech" aria-label="Technologies">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <ProjectLinks repository={project.repository} demo={project.link?.href} />
        </>}
        {experience && <>
          <h3>Responsibilities and contributions</h3>
          <ul className="experience-contributions">{experience.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
          <ul className="story-project-tech" aria-label="Skills">
          {experience.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </>}
        {story.skills?.map(({ title, tags }) => <div key={title}>
          <p>{title}</p>
          <ul className="story-project-tech" aria-label={title}>{tags?.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </div>)}
        {story.resume && <footer className="story-links"><ResumeLink /><ResumeLink download /></footer>}
        {showLinks && <footer className="story-links" aria-label="Portfolio links">
          {profile.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href={profile.linkedIn}>LinkedIn</a>
          <ResumeLink />
          <ResumeLink download />
        </footer>}
      </div>
    </dialog>
  )
}
