import type Phaser from 'phaser'
import { grassTiles, grassTileSize, insideGrass } from './mechanics'

export function addBackyard(scene: Phaser.Scene, motion: MediaQueryList) {
  const ground = scene.add.graphics().setDepth(1.4)
  const blades = scene.add.graphics().setDepth(1.5)
  const rustle = scene.add.graphics()
  for (const [col, row] of grassTiles) {
    const left = col * grassTileSize
    const top = row * grassTileSize
    ground.fillStyle((col + row) % 3 === 0 ? 0x568e49 : 0x59934b)
      .fillRect(left, top, grassTileSize, grassTileSize)
    if (!insideGrass(left + 8, top - 1)) {
      ground.fillStyle(0x639d51).fillRect(left, top, 5 + col % 5, 2)
    }
    if (!insideGrass(left + 8, top + grassTileSize)) {
      ground.fillStyle(0x639d51).fillRect(left + 6, top + 14, 9, 2)
    }

    for (let i = 0; i < 4; i++) {
      const x = left + i % 2 * 8 + (row + i + col) % 3
      const y = top + Math.floor(i / 2) * 8 + (col + i) % 3 + 4
      blades.fillStyle(0x37714a).fillRect(x + 2, y - 3, 2, 5).fillRect(x, y - 1, 6, 3)
      blades.fillStyle(0x78b256).fillRect(x + 1, y - 2, 1, 3).fillRect(x + 4, y - 4, 1, 4)
    }
  }

  let timer: Phaser.Time.TimerEvent | undefined
  return (x: number, y: number, dx: number) => {
    if (motion.matches) return
    const px = Math.round(x)
    const py = Math.round(y)
    const lean = dx < 0 ? 1 : -1
    rustle.clear().setDepth(py + 1)
      .fillStyle(0x396d47).fillRect(px - 7, py - 2, 14, 3)
      .fillStyle(0x9ac364).fillRect(px - 5 + lean, py - 5, 1, 3)
      .fillRect(px + 4 + lean, py - 4, 1, 3)
    timer?.remove()
    timer = scene.time.delayedCall(110, () => rustle.clear())
  }
}
