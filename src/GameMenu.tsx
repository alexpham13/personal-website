import { useEffect, useRef } from 'react'
import { PortfolioContent, ResumeLink } from './Portfolio'
import { sectionIds, sections, type SectionId } from './portfolioData'

export type Panel = 'menu' | SectionId

export function GameMenu({ panel, onSelect, onClose }: {
  panel: Panel
  onSelect: (panel: Panel) => void
  onClose: () => void
}) {
  const popup = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const dialog = popup.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  useEffect(() => {
    if (panel === 'menu') list.current?.querySelector('button')?.focus()
    else heading.current?.focus()
  }, [panel])

  return (
    <dialog
      ref={popup}
      className={`game-menu ${panel === 'menu' ? 'game-menu--list' : 'game-menu--content'}`}
      aria-labelledby="game-menu-heading"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === popup.current) onClose() }}
    >
      <div className="game-menu-body">
        <h2 id="game-menu-heading" ref={heading} tabIndex={-1}>{panel === 'menu' ? 'Menu' : sections[panel].label}</h2>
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
            <li><ResumeLink /></li>
            <li><button onClick={onClose}>Return to Game</button></li>
          </ul>
        ) : (
          <>
            <PortfolioContent section={panel} />
            <div className="game-panel-actions">
              <button onClick={() => onSelect('menu')}>Back to Menu</button>
              <button onClick={onClose}>Return to Game</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
