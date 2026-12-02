import Phaser from 'phaser'
import { TILE, type Prop } from './map'

const FONT: Record<string, number[]> = {
  A: [2, 5, 7, 5, 5], B: [6, 5, 6, 5, 6], C: [3, 4, 4, 4, 3], D: [6, 5, 5, 5, 6],
  E: [7, 4, 6, 4, 7], F: [7, 4, 6, 4, 4], G: [3, 4, 5, 5, 3], H: [5, 5, 7, 5, 5],
  I: [7, 2, 2, 2, 7], J: [1, 1, 1, 5, 2], K: [5, 5, 6, 5, 5], L: [4, 4, 4, 4, 7],
  M: [5, 7, 7, 5, 5], N: [5, 7, 7, 7, 5], O: [2, 5, 5, 5, 2], P: [6, 5, 6, 4, 4],
  Q: [2, 5, 5, 3, 1], R: [6, 5, 6, 5, 5], S: [3, 4, 2, 1, 6], T: [7, 2, 2, 2, 2],
  U: [5, 5, 5, 5, 7], V: [5, 5, 5, 5, 2], W: [5, 5, 7, 7, 5], X: [5, 5, 2, 5, 5],
  Y: [5, 5, 2, 2, 2], Z: [7, 1, 2, 4, 7],
}

// Safari can expose gaps when independently compositing hundreds of adjacent drawImage calls.
// Cache the opaque ground at native scale and retain the tile layers for metadata and collision.
export function drawTerrain(scene: Phaser.Scene, key: string, ground: string, tiles: number[][]) {
  if (!scene.textures.exists(key)) {
    const texture = scene.textures.createCanvas(key, tiles[0].length * TILE, tiles.length * TILE)
    if (!texture) return false
    const { context } = texture
    context.imageSmoothingEnabled = false
    const atlas = scene.textures.get(ground).getSourceImage() as HTMLImageElement
    const columns = atlas.width / TILE
    for (const [y, row] of tiles.entries()) {
      for (const [x, index] of row.entries()) {
        context.drawImage(atlas, index % columns * TILE, Math.floor(index / columns) * TILE,
          TILE, TILE, x * TILE, y * TILE, TILE, TILE)
      }
    }
    texture.refresh()
  }
  scene.add.image(0, 0, key).setOrigin(0)
  return true
}

export function addNameplate(scene: Phaser.Scene, { x, y, label }: Prop) {
  if (!label) return
  const lines = label.toUpperCase().split(' ')
  const longest = Math.max(...lines.map((line) => line.length))
  const width = longest * 4 + 6
  const height = lines.length * 7 + 4
  const left = x - Math.floor(width / 2)
  const top = y - height - 8
  const plate = scene.add.graphics().setDepth(y + .25)
  plate.fillStyle(0x68513b).fillRect(x - 2, top + height - 1, 4, y - (top + height) - 1)
  plate.fillStyle(0x3c513c).fillRect(left, top, width, height)
  plate.fillStyle(0xa97745).fillRect(left + 1, top + 1, width - 2, height - 2)
  plate.fillStyle(0xcd9f60).fillRect(left + 2, top + 2, width - 4, 1)
  plate.fillStyle(0x493c2d).fillRect(left + 2, top + 3, width - 4, height - 5)
  drawPixelLabel(plate, x, top + 4, lines, 0xffe4a4)
}

export function addLabNameplate(scene: Phaser.Scene, x: number, y: number, lines: readonly string[]) {
  // Keep full-height pixel strokes and reclaim width from narrow glyphs and spaces.
  const advance = (letter: string) => letter === ' ' || letter === 'I' || letter === '.' ? 2 : 4
  const widths = lines.map((line) => [...line].reduce((sum, letter) => sum + advance(letter), 0))
  const width = Math.max(...widths) + 3
  const height = lines.length * 6 + 2
  const left = x - Math.floor(width / 2)
  const plate = scene.add.graphics().setDepth(y - 4)
  plate.fillStyle(0x6d8796, .42).fillRect(left, y + 1, width, height)
  plate.fillStyle(0x31475a).fillRect(left, y, width, height)
  plate.fillStyle(0x637c8b).fillRect(left + 1, y + 1, width - 2, 1)
  plate.fillStyle(0xf0edde)
  for (const [row, line] of lines.entries()) {
    let start = x - Math.floor(widths[row] / 2)
    for (const letter of line) {
      const glyph = letter === 'I' ? [1, 1, 1, 1, 1] : letter === '.' ? [0, 0, 0, 0, 1] : FONT[letter]
      glyph?.forEach((bits, dy) => {
        for (let dx = 0; dx < advance(letter) - 1; dx++) {
          if (bits & (1 << (advance(letter) - 2 - dx))) plate.fillRect(start + dx, y + 2 + row * 6 + dy, 1, 1)
        }
      })
      start += advance(letter)
    }
  }
}

function drawPixelLabel(plate: Phaser.GameObjects.Graphics, x: number, y: number, lines: readonly string[], color: number) {
  plate.fillStyle(color)
  for (const [row, line] of lines.entries()) {
    const start = x - Math.floor((line.length * 4 - 1) / 2)
    for (const [i, letter] of [...line].entries()) {
      const glyph = FONT[letter]
      glyph?.forEach((bits, dy) => {
        for (let dx = 0; dx < 3; dx++) {
          if (bits & (1 << (2 - dx))) plate.fillRect(start + i * 4 + dx, y + row * 7 + dy, 1, 1)
        }
      })
    }
  }
}

export function propShadow(shadows: Phaser.GameObjects.Graphics, prop: Prop) {
  if (!prop.solid) return
  const { x, y, frame } = prop
  const [width] = prop.solid
  const broad = frame <= 9
  const half = Math.round(width / 2) + (frame === 6 ? 6 : broad ? 4 : 1)
  const offset = broad ? 7 : 3
  shadows.fillStyle(0x263f35, .28)
    .fillRect(x - half + offset, y - 5, 2 * half, broad ? 8 : 4)
    .fillRect(x - half + offset + 3, y + (broad ? 3 : -1), 2 * half - 5, 2)
  shadows.fillStyle(0x25382d, .29)
    .fillRect(x - half + 2, y - 3, 2 * half - 4, 3)
}

export function drawAmbient(
  layer: Phaser.GameObjects.Graphics, ripples: { x: number; y: number }[], time: number, moving: boolean,
) {
  layer.clear()
  const ripplePhase = Math.floor(time / 320) % 4
  for (const [index, ripple] of ripples.entries()) {
    const phase = (ripplePhase + index) % 4
    layer.fillStyle(0xa3dbc3, .54 - phase * .1)
      .fillRect(ripple.x - phase, ripple.y, 3 + phase * 2, 1)
    if (phase === 1) layer.fillRect(ripple.x + 1, ripple.y + 3, 3, 1)
  }
  if (!moving) return

  for (const [i, [x, y]] of [[222, 301], [166, 237], [455, 378]].entries()) {
    const cycle = time / (690 + i * 110) + i * 2
    const bx = Math.round(x + Math.sin(cycle) * 11)
    const by = Math.round(y + Math.cos(cycle * 1.7) * 5)
    const spread = Math.floor(time / 98 + i) % 2
    layer.fillStyle(i === 1 ? 0xeab46c : 0xffe5a0)
      .fillRect(bx - 2 - spread, by - 1, 2 + spread, 2)
      .fillRect(bx + 1, by - 1, 2 + spread, 2)
    layer.fillStyle(0x8c784e).fillRect(bx, by, 1, 2)
  }

  const leafTime = time % 12000
  if (leafTime < 2100) {
    const progress = leafTime / 2100
    const leafX = Math.round(188 + progress * 53)
    const leafY = Math.round(218 + progress * 18 + Math.sin(progress * 15) * 4)
    layer.fillStyle(0xc6db82, Math.min(1, progress * 7, (1 - progress) * 7))
      .fillRect(leafX, leafY, 3, 1).fillRect(leafX + 1, leafY + 1, 2, 1)
  }
}
