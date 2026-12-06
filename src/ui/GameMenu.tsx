import { useEffect, useRef, useState } from 'react'
import { PortfolioContent } from '../portfolio/Portfolio'
import { ResumeLink } from '../portfolio/PortfolioLinks'
import { introduction, profile, university, sectionIds, sections, type SectionId } from '../portfolio/portfolioData'

export type Panel = 'menu' | SectionId

export function GameMenu({ panel, onSelect, onClose, onPortfolio }: {
  panel: Panel
  onSelect: (panel: Panel) => void
  onClose: () => void
  onPortfolio: () => void
}) {
  const [closing, setClosing] = useState(false)
  function close() {
    if (panel === 'menu' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) onClose()
    else setClosing(true)
  }

  const popup = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const dialog = popup.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  useEffect(() => {
    if (popup.current) popup.current.scrollTop = 0
    if (panel === 'menu') list.current?.querySelector('button')?.focus()
    else heading.current?.focus()
  }, [panel])

  return (
    <dialog
      ref={popup}
      className={`game-menu ${panel === 'menu' ? 'game-menu--list' : 'game-menu--content'}${closing ? ' game-menu--closing' : ''}`}
      onAnimationEnd={(event) => {
        if (event.target === popup.current && closing) onClose()
      }}
      aria-labelledby="game-menu-heading"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === popup.current) close() }}
    >
      <div className="game-menu-body">
        <div className="game-panel-heading">
          <h2 id="game-menu-heading" ref={heading} tabIndex={-1}>{panel === 'menu' ? 'Menu' : sections[panel].label}</h2>
          {panel !== 'menu' && <button type="button" className="game-panel-close" aria-label="Close portfolio panel" onClick={close} />}
        </div>
        {panel === 'menu' ? (
          <ul className="game-menu-options" ref={list} onKeyDown={(event) => {
            if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
            const items = Array.from(list.current?.querySelectorAll('button, a') ?? []) as HTMLElement[]
            const index = items.indexOf(document.activeElement as HTMLElement)
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
              : (index + (event.key === 'ArrowUp' ? items.length - 1 : 1)) % items.length
            event.preventDefault()
            items[next]?.focus()
          }}>
            {sectionIds.map((id) => <li key={id}><button onClick={() => onSelect(id)}>{sections[id].label}</button></li>)}
            <li><button onClick={onPortfolio}>View Full Portfolio</button></li>
            <li><ResumeLink /></li>
            <li><ResumeLink download /></li>
            <li><button onClick={close}>Return to Game</button></li>
          </ul>
        ) : (
          <>
            {panel === 'about' ? (
              <>
                <div className="game-profile">
                  <div className="game-profile-portrait" aria-hidden="true"><span /></div>
                  <div>
                    <h3>{profile.name}</h3>
                    <p>{profile.professionalSubtitle}</p>
                    <p>{university}</p>
                  </div>
                </div>
                <p className="game-profile-intro">{introduction}</p>
                <dl className="game-profile-facts">
                  {sections.about.entries.slice(1).map((item) => (
                    <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}{item.note && <small>{item.note}</small>}</dd></div>
                  ))}
                </dl>
              </>
            ) : <PortfolioContent section={panel} />}
            <div className="game-panel-actions">
              <button onClick={() => onSelect('menu')}>Back to Menu</button>
              <button onClick={close}>Return to Game</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
