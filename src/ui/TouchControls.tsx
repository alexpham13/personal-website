import { useEffect, useRef, useState } from 'react'
import type { Direction } from '../game/runtime'

const directions = [
  { label: 'Move up', icon: '▲', direction: 3 },
  { label: 'Move left', icon: '◀', direction: 1 },
  { label: 'Move right', icon: '▶', direction: 2 },
  { label: 'Move down', icon: '▼', direction: 0 },
] as const

export function TouchControls({ nearby, move, interact }: {
  nearby: string | null
  move: (direction: Direction | null) => void
  interact: () => void
}) {
  const pointer = useRef<number | null>(null)
  const [pressed, setPressed] = useState<Direction | null>(null)

  useEffect(() => {
    function release() {
      pointer.current = null
      setPressed(null)
      move(null)
    }
    window.addEventListener('blur', release)
    document.addEventListener('visibilitychange', release)
    return () => {
      window.removeEventListener('blur', release)
      document.removeEventListener('visibilitychange', release)
      move(null)
    }
  }, [move])

  function release(pointerId: number) {
    if (pointer.current !== pointerId) return
    pointer.current = null
    setPressed(null)
    move(null)
  }

  return (
    <div className="touch-controls" role="group" aria-label="Touch game controls"
      onContextMenu={(event) => event.preventDefault()}>
      <div className="touch-pad">
        {directions.map(({ label, icon, direction }) => (
          <button type="button" aria-label={label} key={direction}
            data-direction={direction} data-held={pressed === direction}
            onPointerDown={(event) => {
              if (pointer.current !== null || event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              pointer.current = event.pointerId
              setPressed(direction)
              move(direction)
            }}
            onPointerUp={(event) => release(event.pointerId)}
            onLostPointerCapture={(event) => release(event.pointerId)}
            onPointerCancel={(event) => release(event.pointerId)}>
            <span aria-hidden="true">{icon}</span>
          </button>
        ))}
      </div>
      <button type="button" className="touch-action" onClick={interact}>
        <span className="touch-action-icon" aria-hidden="true">A</span>
        <span>{nearby ?? 'Interact'}</span>
      </button>
    </div>
  )
}
