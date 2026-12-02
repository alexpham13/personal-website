import Phaser from 'phaser'
import { SPAWN, TOWN_HEIGHT, TOWN_WIDTH, type Landmark } from './town/map'
import type { TownBridge } from './town/scene'

const SPEED = 88
const STEP_MS = 112
const directions = [{ x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -1 }]
const bindings = new Map([
  ['arrowdown', 0], ['s', 0], ['arrowleft', 1], ['a', 1],
  ['arrowright', 2], ['d', 2], ['arrowup', 3], ['w', 3],
])

export function addPlayer(
  scene: Phaser.Scene,
  hero: Phaser.GameObjects.Image,
  collision: Phaser.Tilemaps.TilemapLayer,
  landmarks: Landmark[],
  bridge: TownBridge,
) {
  const heldKeys = new Set<string>()
  let { x, y } = SPAWN
  let facing = 3
  let walkingTime = 0
  hero.setPosition(x, y).setDepth(y)

  function blocked(nx: number, ny: number) {
    if (nx < 7 || nx > TOWN_WIDTH - 7 || ny < 7 || ny > TOWN_HEIGHT - 7) return true
    return [[-5, -5], [5, -5], [-5, 0], [5, 0]].some(([dx, dy]) =>
      collision.getTileAtWorldXY(nx + dx, ny + dy)?.collides)
  }

  function interact() {
    const vector = directions[facing]
    // Prefer the object in front of the player. Accept nearby signs from any side.
    const nearby = landmarks.flatMap((landmark) => {
      const dx = landmark.x - x
      const dy = landmark.y - y
      const distance = Math.hypot(dx, dy)
      const forward = dx * vector.x + dy * vector.y
      return distance < 27 && (forward > 1 || distance < 20)
        ? [{ landmark, score: distance - (forward > 1 ? 8 : 0) }]
        : []
    }).sort((a, b) => a.score - b.score)
    if (nearby[0]) {
      heldKeys.clear()
      bridge.open(nearby[0].landmark.message)
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!bridge.enabled() || bridge.dialogueActive() || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
    const key = event.key.toLowerCase()
    if (bindings.has(key)) {
      event.preventDefault()
      if (!event.repeat) heldKeys.add(key)
    } else if ((key === 'e' || event.code === 'Space') && !event.repeat
      && !(event.target instanceof HTMLElement && event.target.closest('button, input, textarea, select'))) {
      event.preventDefault()
      interact()
    }
  }

  const onKeyUp = (event: KeyboardEvent) => heldKeys.delete(event.key.toLowerCase())
  const clear = () => heldKeys.clear()
  const update = (_time: number, delta: number) => {
    let direction: number | undefined
    if (bridge.enabled() && !bridge.dialogueActive()) {
      for (const key of heldKeys) direction = bindings.get(key)
    }

    let moving = false
    if (direction !== undefined) {
      if (facing !== direction) walkingTime = 0
      facing = direction
      const vector = directions[facing]
      const distance = SPEED * Math.min(delta, 32) / 1000
      const nx = x + vector.x * distance
      const ny = y + vector.y * distance
      if (!blocked(nx, ny)) {
        x = nx
        y = ny
        moving = true
      }
    }

    walkingTime = moving ? walkingTime + delta : 0
    const frame = moving ? 1 + Math.floor(walkingTime / STEP_MS) % 3 : 0
    hero.setPosition(Math.round(x), Math.round(y)).setDepth(Math.round(y) + .5).setFrame(facing * 4 + frame)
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
  })
}
