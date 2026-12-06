import type Phaser from 'phaser'
import { nextNpcDialogue, type NpcDefinition, type NpcProgress } from './npcData'
import type { Direction, GameBridge, Landmark } from './runtime'

function facingToward(dx: number, dy: number): Direction {
  return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 1 : 2) : (dy < 0 ? 3 : 0)
}

export function addNpc(scene: Phaser.Scene, definition: NpcDefinition, texture: string, bridge: GameBridge) {
  const progress = bridge.progress()
  const { x, y, facing } = definition.spawn
  const state: NpcProgress = progress.npcs.get(definition.id) ?? { facing, line: 0, tributeSeen: false }
  progress.npcs.set(definition.id, state)

  const sprite = scene.add.image(x, y, texture).setOrigin(.5, 33 / 34)
    .setDepth(y + .25).setFrame(state.facing * 4)
  scene.add.graphics().setDepth(.75).setPosition(x, y)
    .fillStyle(0x2f4638, .32).fillRect(-6, -2, 12, 3)

  const occupies = (px: number, py: number) => Math.abs(px - x) < 10 && Math.abs(py - y) < 8
  const landmark: Landmark = {
    x,
    y,
    prompt: `Talk to ${definition.name}`,
    marker: { kind: 'optional', y: y - 32 },
    action(player) {
      state.facing = facingToward(player.x - x, player.y - y)
      sprite.setFrame(state.facing * 4)
      return { kind: 'dialogue', message: nextNpcDialogue(definition, state, progress) }
    },
  }
  return { landmark, occupies }
}
