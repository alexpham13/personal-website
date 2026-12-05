import type { Direction } from './game/runtime'

const moves: { label: string; icon: string; direction: Direction }[] = [
  { label: 'Move up', icon: '▲', direction: 3 },
  { label: 'Move left', icon: '◀', direction: 1 },
  { label: 'Move down', icon: '▼', direction: 0 },
  { label: 'Move right', icon: '▶', direction: 2 },
]

export function TouchControls({ nearby, move, interact }: {
  nearby: string | null
  move: (direction: Direction | null) => void
  interact: () => void
}) {
  return (
    <div className="touch-controls" aria-label="Touch game controls">
      <div className="touch-pad">
        {moves.map(({ label, icon, direction }) => (
          <button type="button" aria-label={label} key={label}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              move(direction)
            }}
            onPointerUp={(event) => { if (event.isPrimary) move(null) }}
            onLostPointerCapture={(event) => { if (event.isPrimary) move(null) }}
            onPointerCancel={(event) => { if (event.isPrimary) move(null) }}>
            <span aria-hidden="true">{icon}</span>
          </button>
        ))}
      </div>
      <button type="button" className="touch-action" onClick={interact}>{nearby ?? 'Interact'}</button>
    </div>
  )
}
