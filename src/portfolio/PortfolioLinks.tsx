import { profile } from './portfolioData'

export function ProjectLinks({ repository, demo }: { repository?: string; demo?: string }) {
  if (!repository && !demo) return null

  return (
    <div className="project-links">
      {repository && <a href={repository} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
          <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.82 1.23.82.71 1.23 1.87.87 2.33.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82A7.66 7.66 0 0 1 8 3.85c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.87 3.75-3.66 3.95.29.25.54.74.54 1.49v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
        </svg>
        View Source
      </a>}
      {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Live Demo</a>}
    </div>
  )
}

export function ResumeLink({ download = false }: { download?: boolean }) {
  return download
    ? <a href={profile.resumeUrl} download="Alex-Pham-Resume.pdf">Download résumé</a>
    : <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé</a>
}
