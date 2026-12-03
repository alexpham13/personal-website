import Phaser from 'phaser'
import { nextNpcDialogue, type NpcDefinition, type NpcProgress } from './npcData'
import { SPEED, STEP_MS } from './player'
import type { Direction, GameBridge, Landmark } from './runtime'

function facingToward(dx: number, dy: number): Direction {
  return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0)
}

export function addNpc(scene: Phaser.Scene, definition: NpcDefinition, texture: string, bridge: GameBridge,
  hero: Phaser.GameObjects.Image, collision: Phaser.Tilemaps.TilemapLayer) {
  const progress = bridge.progress()
  const { spawn, route } = definition
  const roaming = !!route?.length
  const state: NpcProgress = progress.npcs.get(definition.id) ?? {
    ...spawn, next: 0, wait: 0, line: 0, tributeSeen: false,
  }
  progress.npcs.set(definition.id, state)
  const sprite = scene.add.image(state.x, state.y, texture).setOrigin(.5, 33 / 34)
  const shadow = scene.add.graphics().setDepth(.75)
    .fillStyle(0x2f4638, .32).fillRect(-6, -2, 12, 3)
  let walkTime = 0

  function draw(frame = 0) {
    const x = Math.round(state.x)
    const y = Math.round(state.y)
    sprite.setPosition(x, y).setDepth(y + .25)
    sprite.setFrame(state.facing * 4 + frame)
    shadow.setPosition(x, y)
  }

  const overlaps = (x: number, y: number, otherX: number, otherY: number) =>
    Math.abs(x - otherX) < 10 && Math.abs(y - otherY) < 8
  const occupies = (x: number, y: number) => overlaps(x, y, state.x, state.y)

  const landmark: Landmark = {
    get x() { return state.x },
    get y() { return state.y },
    prompt: `Talk to ${definition.name}`,
    marker: { kind: 'optional', get y() { return state.y - 32 } },
    action(player) {
      state.facing = facingToward(player.x - state.x, player.y - state.y)
      walkTime = 0
      draw()
      return { kind: 'dialogue', message: nextNpcDialogue(definition, state, progress) }
    },
  }

  function update(_time: number, delta: number) {
    if (!route?.length || !bridge.enabled()) return
    if (state.wait > 0) {
      state.wait -= delta
      const previous = route[(state.next + route.length - 1) % route.length]
      if (previous.look !== undefined && state.wait < previous.pause * .55) state.facing = previous.look
      draw()
      return
    }
    const target = route[state.next]
    const dx = target.x - state.x
    const dy = target.y - state.y
    const distance = Math.hypot(dx, dy)
    if (distance < .01) {
      state.next = (state.next + 1) % route.length
      state.wait = target.pause
      walkTime = 0
      draw()
      return
    }

    const step = Math.min(distance, SPEED * Math.min(delta, 32) / 1000)
    const x = state.x + dx / distance * step
    const y = state.y + dy / distance * step
    state.facing = facingToward(dx, dy)
    const blocked = overlaps(x, y, hero.x, hero.y)
      || [[-5, -5], [5, -5], [-5, 0], [5, 0]].some(([ox, oy]) =>
        collision.getTileAtWorldXY(x + ox, y + oy)?.collides)
    if (!blocked) {
      state.x = x
      state.y = y
      walkTime += delta
    } else {
      walkTime = 0
    }
    draw(blocked ? 0 : 1 + Math.floor(walkTime / STEP_MS) % 3)
  }

  draw()
  if (roaming) {
    scene.events.on(Phaser.Scenes.Events.UPDATE, update)
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => scene.events.off(Phaser.Scenes.Events.UPDATE, update))
  }
  return { landmark, occupies }
}
