import { useEffect, useId, useRef } from 'react'
import type { Story } from './game/runtime'
import { ProjectLinks } from './ProjectLinks'
import { ResumeLink } from './Portfolio'
import { labProjects, profile } from './portfolioData'

export function StoryPanel({ story, onClose, showLinks = false }: {
  story: Story
  onClose: () => void
  showLinks?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const id = useId()
  const project = story.project && labProjects[story.project]

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    heading.current?.focus()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className={`story-panel${showLinks ? ' story-panel--intro' : project ? ' story-panel--project' : ''}`} aria-labelledby={id}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === dialog.current) onClose() }}>
      <div className="story-panel-inner">
        <header className="game-panel-heading">
          <h2 id={id} ref={heading} tabIndex={-1}>{story.title}</h2>
          <button type="button" className="game-panel-close" aria-label="Close" onClick={onClose} />
        </header>
        {story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {project && <>
          <ul className="story-project-tech" aria-label="Technologies">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
          <ProjectLinks repository={project.repository} demo={project.link?.href} />
        </>}
        {showLinks && <footer className="story-links" aria-label="Portfolio links">
          {profile.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href={profile.linkedIn}>LinkedIn</a>
          <ResumeLink compact />
        </footer>}
      </div>
    </dialog>
  )
}
