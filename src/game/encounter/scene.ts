import Phaser from 'phaser'
import playerSheet from '../../assets/characters/player.png'

const width = 256
const height = 164

function drawOpponent(ctx: CanvasRenderingContext2D) {
  const b = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  const ink = '#2b2034'
  const skin = '#a96041'
  const light = '#ce8a5e'
  const shade = '#733f36'
  const gold = '#ffcc5e'
  const purple = '#704aa5'
  b(ink, 25, 3, 15, 2)
  b(ink, 22, 5, 20, 3)
  b(ink, 20, 7, 24, 19)
  b(shade, 22, 9, 21, 17)
  b(skin, 23, 9, 17, 13)
  b(light, 23, 10, 12, 3)
  b('#4c3337', 22, 6, 20, 3)
  b('#dcb674', 21, 9, 23, 2)
  b(ink, 24, 14, 4, 2)
  b(ink, 32, 14, 4, 2)
  b(light, 28, 16, 3, 3)
  b(ink, 23, 20, 17, 5)
  b(ink, 26, 25, 12, 2)
  b(skin, 27, 21, 7, 2)
  b('#eed3ab', 28, 22, 4, 1)
  b(shade, 27, 26, 10, 6)
  b(ink, 17, 28, 32, 28)
  b(ink, 12, 32, 12, 21)
  b(skin, 14, 33, 8, 18)
  b(light, 14, 35, 3, 10)
  b(ink, 8, 45, 15, 10)
  b(skin, 10, 47, 12, 6)
  b(ink, 45, 33, 10, 24)
  b(skin, 46, 34, 7, 21)
  b(shade, 50, 43, 3, 11)
  b(purple, 20, 30, 26, 24)
  b('#513579', 39, 31, 6, 22)
  b(gold, 20, 29, 5, 2)
  b(gold, 38, 29, 7, 2)
  b(gold, 20, 31, 2, 15)
  b(gold, 44, 31, 2, 15)
  b(gold, 25, 31, 13, 2)
  const digits = ['### ###', '..# ..#', '### .##', '#.. ..#', '### ###']
  digits.forEach((row, y) => [...row].forEach((dot, x) => {
    if (dot === '#') b(gold, 25 + x * 2, 37 + y * 2, 2, 2)
  }))
  b(ink, 18, 54, 31, 14)
  b('#67428f', 20, 55, 27, 11)
  b(gold, 20, 63, 27, 2)
  b(ink, 31, 62, 3, 6)
  b(ink, 20, 68, 11, 11)
  b(ink, 36, 68, 11, 11)
  b(skin, 22, 68, 7, 7)
  b(shade, 38, 68, 7, 7)
  b('#f7e2b3', 20, 75, 10, 4)
  b('#f7e2b3', 36, 75, 11, 4)
  b(ink, 15, 79, 16, 7)
  b(ink, 35, 79, 16, 7)
  b('#f9cf65', 16, 80, 13, 4)
  b('#e5a649', 36, 80, 13, 4)
  // The ball is tucked against the bent arm.
  b('#56363a', 6, 39, 11, 14)
  b('#56363a', 4, 42, 15, 8)
  b('#cd7439', 7, 40, 9, 12)
  b('#e28d49', 5, 43, 12, 6)
  b('#ad5b36', 5, 46, 13, 1)
  b('#ad5b36', 11, 40, 1, 12)
  b(skin, 10, 50, 10, 3)
}

export function makeEncounterScene() {
  return {
    key: 'battle',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists('origins-player')) {
        this.load.spritesheet('origins-player', playerSheet, { frameWidth: 24, frameHeight: 34 })
      }
    },
    create(this: Phaser.Scene) {
      this.scale.resize(width, height)
      this.cameras.main.setSize(width, height)
      this.cameras.main.roundPixels = true
      const field = this.add.graphics()
      field.fillStyle(0xf4e6ae).fillRect(0, 0, width, 49)
      field.fillStyle(0xcece84).fillRect(0, 41, width, 9)
      for (let i = -1; i < 13; i++) {
        const x = i * 24
        const y = 31 + ((i + 1) * 7) % 13
        field.fillStyle(0x879c65).fillRect(x, y + 6, 29, 23).fillRect(x + 5, y, 17, 11)
        field.fillStyle(0xa9b574).fillRect(x + 7, y + 2, 11, 4)
      }
      field.fillStyle(0xa2bf70).fillRect(0, 57, width, 107)
      field.fillStyle(0x92b465).fillRect(0, 63, width, 10)
      for (let i = 0; i < 53; i++) {
        const x = (i * 73 + 13) % width
        const y = 69 + (i * 31) % 94
        field.fillStyle(0x83a864).fillRect(x, y, 3, 1).fillRect(x + 1, y - 2, 1, 2)
      }
      for (const [x, y, w, h] of [[184, 102, 99, 27], [67, 144, 108, 30]]) {
        field.fillStyle(0x668d58).fillEllipse(x + 2, y + 3, w, h)
        field.fillStyle(0xcad690).fillEllipse(x, y, w, h)
        field.fillStyle(0xb5ca7d).fillEllipse(x, y + 3, w - 10, h - 8)
      }
      if (!this.textures.exists('battle-opponent')) {
        const texture = this.textures.createCanvas('battle-opponent', 64, 88)!
        drawOpponent(texture.context)
        texture.refresh()
      }
      this.add.image(184, 102, 'battle-opponent').setOrigin(.5, 1)
      this.add.image(66, 144, 'origins-player', 12).setOrigin(.5, 33 / 34).setScale(2)
    },
  }
}
