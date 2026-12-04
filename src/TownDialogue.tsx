import { useEffect, useRef, useState } from 'react'
import { sections, type SectionId } from './portfolioData'
import type { Dialogue, Story } from './game/runtime'

export function TownDialogue({ message, onClose, onSection, onStory, onTick, onDismiss }: {
  message: Dialogue
  onClose: () => void
  onDismiss?: () => void
  onSection: (section: SectionId) => void
  onStory: (story: Story) => void
  onTick?: () => void
}) {
  const pages = [message.text, ...message.pages ?? []]
  const [page, setPage] = useState(0)
  const [count, setCount] = useState(0)
  const panel = useRef<HTMLElement>(null)
  const tick = useRef(onTick)
  const text = pages[page]
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const complete = reducedMotion || count >= text.length
  const last = page === pages.length - 1
  const section = last ? message.section : undefined

  const story = last ? message.story : undefined
  const actionLabel = story ? 'Read note' : section ? `View ${sections[section].label}` : null

  function advance() {
    if (!complete) setCount(text.length)
    else if (story) onStory(story)
    else if (section) onSection(section)
    else if (last) onClose()
    else {
      setCount(0)
      setPage(page + 1)
    }
  }

  useEffect(() => { panel.current?.focus() }, [page])
  useEffect(() => { tick.current = onTick }, [onTick])
  useEffect(() => {
    if (complete) return
    const timer = window.setTimeout(() => {
      if (count % 3 === 0 && /\S/.test(text[count])) tick.current?.()
      setCount(count + 1)
    }, 24)
    return () => window.clearTimeout(timer)
  }, [complete, text, count])

  return (
    <section
      id="town-dialogue" className="town-dialogue"
      ref={panel}
      tabIndex={-1}
      aria-labelledby="town-speaker"
      onClick={(event) => {
        if (!(event.target instanceof Element && event.target.closest('button'))) advance()
      }}
      onKeyDown={(event) => {
        if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key === 'Escape') {
          event.preventDefault()
          const dismiss = onDismiss ?? onClose
          dismiss()
        } else if (event.key.toLowerCase() === 'e' || (event.code === 'Space' && event.target === panel.current)) {
          event.preventDefault()
          advance()
        }
      }}
    >
      <h2 id="town-speaker">{message.title}</h2>
      <p className="visually-hidden" aria-live="polite">{text}</p>
      <p className="town-dialogue-text" aria-hidden="true">
        <span>{reducedMotion ? text : text.slice(0, count)}</span>
        {!complete && <span className="town-untyped">{text.slice(count)}</span>}
      </p>
      <div className="town-dialogue-actions">
        {complete && actionLabel && <button type="button" className="town-dismiss" onClick={onClose}>Continue exploring</button>}
        {complete && actionLabel && <button type="button" className="town-view" onClick={advance}>{actionLabel}</button>}
        <button type="button" className="town-next" onClick={advance}
          aria-label={!complete ? 'Show text' : actionLabel ? 'Open details' : last ? 'Close dialogue' : 'Continue'}>
          {complete && <span className="town-next-arrow" aria-hidden="true" />}
        </button>
      </div>
    </section>
  )
}
