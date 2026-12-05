import type Phaser from 'phaser'

const pads = [[412, 343], [427, 350], [451, 334], [463, 364], [432, 381]]

export function drawPondDetails(layer: Phaser.GameObjects.Graphics, time: number, moving: boolean) {
  for (const [i, [x, y]] of pads.entries()) {
    layer.fillStyle(0x285c54, .65).fillRect(x - 5, y - 1, 10, 5)
    layer.fillStyle(0x6ca462).fillRect(x - 5, y - 2, 10, 4).fillRect(x - 3, y - 3, 6, 6)
    layer.fillStyle(0x96b768).fillRect(x - 3, y - 2, 4, 1)
    layer.fillStyle(0x38887f).fillRect(x + 3, y, 2, 1)
    if (i % 2 === 1) {
      layer.fillStyle(0xc98f9f).fillRect(x - 1, y - 5, 4, 3)
      layer.fillStyle(0xffdcbe).fillRect(x, y - 6, 2, 2)
    }
  }

  const drift = Math.floor(time / 420) % 4
  for (const [i, [x, y]] of [[399, 351], [440, 354], [448, 373], [457, 348], [421, 366]].entries()) {
    const offset = (i + drift) % 4
    layer.fillStyle(0xb7e2bc, .22 + offset * .06)
      .fillRect(x - offset, y, 6 + offset, 1).fillRect(x + 2, y + 2, 4, 1)
  }

  const visit = time % 10500
  if (!moving || visit > 2500) return
  const progress = visit / 2500
  const x = Math.round(404 + progress * 48)
  const y = Math.round(403 + Math.sin(progress * 8) * 5)
  const wing = Math.floor(time / 100) % 2
  layer.fillStyle(0xf2b3a7).fillRect(x - 2 - wing, y - 2, 2 + wing, 2)
    .fillRect(x + 1, y - 2, 2 + wing, 2)
  layer.fillStyle(0x73585a).fillRect(x, y - 1, 1, 2)
}
