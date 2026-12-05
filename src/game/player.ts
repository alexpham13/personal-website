import Phaser from 'phaser'
import { addInteractionMarkers } from './interactionMarkers'
import { sections } from '../portfolioData'
import type { Direction, GameBridge, Landmark } from './runtime'

export const SPEED = 88
export const STEP_MS = 112
const directions = [{ x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -1 }]
const footSamples = [[-5, -5], [5, -5], [-5, 0], [5, 0]] as const
const interactionRange = 27
const nearbyRange = 20
const bindings = new Map<string, Direction>([
  ['arrowdown', 0], ['s', 0], ['arrowleft', 1], ['a', 1],
  ['arrowright', 2], ['d', 2], ['arrowup', 3], ['w', 3],
])

export function addPlayer(
  scene: Phaser.Scene,
  hero: Phaser.GameObjects.Image,
  collision: Phaser.Tilemaps.TilemapLayer,
  landmarks: Landmark[],
  bridge: GameBridge,
  area: { width: number; height: number; spawn: { x: number; y: number; facing: Direction }; occupied?: (x: number, y: number) => boolean; onMove?: (fromX: number, fromY: number, x: number, y: number) => void },
) {
  const heldKeys = new Set<string>()
  let { x, y, facing } = area.spawn
  let lastTouchAction = bridge.touch().action
  let lastPrompt: string | null = null
  let walkingTime = 0
  hero.setPosition(x, y).setDepth(y).setFrame(facing * 4)

  function blocked(nx: number, ny: number) {
    if (nx < 7 || nx > area.width - 7 || ny < 7 || ny > area.height - 7) return true
    return area.occupied?.(nx, ny) || footSamples.some(([dx, dy]) =>
      collision.getTileAtWorldXY(nx + dx, ny + dy)?.collides)
  }

  function nearestLandmark() {
    const vector = directions[facing]
    // Prefer the object in front of the player. Accept nearby signs from any side.
    let closest: Landmark | undefined
    let bestScore = Infinity
    for (const landmark of landmarks) {
      const dx = landmark.x - x
      const dy = landmark.y - y
      const distance = Math.hypot(dx, dy)
      const forward = dx * vector.x + dy * vector.y
      const score = distance - (forward > 1 ? 8 : 0)
      if (distance < interactionRange && (forward > 1 || distance < nearbyRange) && score < bestScore) {
        closest = landmark
        bestScore = score
      }
    }
    return closest
  }

  function interact(landmark = nearestLandmark()) {
    if (!landmark) return false
    heldKeys.clear()
    walkingTime = 0
    bridge.interact(typeof landmark.action === 'function' ? landmark.action({ x, y }) : landmark.action)
    return true
  }

  const updateMarkers = landmarks.some((landmark) => landmark.marker)
    ? addInteractionMarkers(scene, landmarks, (target) => {
      if (bridge.enabled() && Math.hypot(target.x - x, target.y - y) < interactionRange) interact(target)
    }) : undefined

  function updatePrompt(landmark?: Landmark) {
    const action = typeof landmark?.action === 'function' ? undefined : landmark?.action
    const label = landmark?.prompt ?? (action?.kind === 'dialogue' ? action.message.title
      : action?.kind === 'section' ? sections[action.section].label : null)
    if (label !== lastPrompt) {
      lastPrompt = label
      bridge.prompt(label)
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!bridge.enabled() || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
    const target = event.target instanceof HTMLElement ? event.target : null
    if (target?.closest('input, textarea, select, [contenteditable]')) return
    const key = event.key.toLowerCase()
    if (bindings.has(key)) {
      event.preventDefault()
      if (!event.repeat) heldKeys.add(key)
    } else if (!event.repeat && (key === 'e' || (event.code === 'Space' && !target?.closest('button, a')))) {
      event.preventDefault()
      interact()
    }
  }

  const onKeyUp = (event: KeyboardEvent) => heldKeys.delete(event.key.toLowerCase())
  const clear = () => heldKeys.clear()
  const update = (time: number, delta: number) => {
    const touch = bridge.touch()
    let direction: Direction | undefined
    if (bridge.enabled()) {
      if (touch.action !== lastTouchAction) {
        lastTouchAction = touch.action
        if (interact()) return
      }
      direction = touch.direction ?? undefined
      for (const key of heldKeys) direction = bindings.get(key)
    } else {
      heldKeys.clear()
    }
    lastTouchAction = touch.action

    let moving = false
    if (direction !== undefined) {
      if (facing !== direction) walkingTime = 0
      facing = direction
      const vector = directions[facing]
      const distance = SPEED * Math.min(delta, 32) / 1000
      const nx = x + vector.x * distance
      const ny = y + vector.y * distance
      if (distance > 0 && !blocked(nx, ny)) {
        area.onMove?.(x, y, nx, ny)
        x = nx
        y = ny
        moving = true
      }
    }

    walkingTime = moving ? walkingTime + delta : 0
    const frame = moving ? 1 + Math.floor(walkingTime / STEP_MS) % 3 : 0
    hero.setPosition(Math.round(x), Math.round(y)).setDepth(Math.round(y) + .5).setFrame(facing * 4 + frame)
    const enabled = bridge.enabled()
    const selected = enabled ? nearestLandmark() : undefined
    updatePrompt(selected)
    updateMarkers?.(selected, time, enabled)
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', clear)
  scene.events.on(Phaser.Scenes.Events.UPDATE, update)
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('blur', clear)
    scene.events.off(Phaser.Scenes.Events.UPDATE, update)
    updatePrompt()
  })
}
