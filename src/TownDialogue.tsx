import { useEffect, useRef, useState } from 'react'
import type { Dialogue } from './game/town/map'

export function TownDialogue({ message, onClose }: { message: Dialogue; onClose: () => void }) {
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? message.text.length : 0)
  const panel = useRef<HTMLElement>(null)
  const complete = count >= message.text.length

  function advance() {
    if (complete) onClose()
    else setCount(message.text.length)
  }

  useEffect(() => { panel.current?.focus() }, [])

  useEffect(() => {
    if (complete) return
    const timer = window.setInterval(() => setCount((current) => Math.min(message.text.length, current + 1)), 22)
    return () => window.clearInterval(timer)
  }, [complete, message.text.length])

  return (
    <section
      className="town-dialogue"
      ref={panel}
      tabIndex={-1}
      aria-labelledby="town-speaker"
      onKeyDown={(event) => {
        if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key === 'Escape') {
          event.preventDefault()
          onClose()
        } else if (event.key.toLowerCase() === 'e' || (event.code === 'Space' && event.target === panel.current)) {
          event.preventDefault()
          advance()
        }
      }}
    >
      <h2 id="town-speaker">{message.title}</h2>
      <p className="visually-hidden">{message.text}</p>
      <p className="town-dialogue-text" aria-hidden="true">{message.text.slice(0, count)}</p>
      <button type="button" className="town-next" onClick={advance}>{complete ? 'Close' : 'Show text'}</button>
    </section>
  )
}
