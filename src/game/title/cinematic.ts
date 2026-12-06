import Phaser from 'phaser'
import { HEIGHT, WIDTH } from './art'
import seatedArt from '../../assets/characters/seated.png'

const PORTRAIT = 'title-portrait'

function foregroundX(viewport: HTMLElement) {
  // Use the same horizontal crop as the CSS cover image.
  const { clientWidth: width, clientHeight: height } = viewport
  const span = height ? Math.min(WIDTH, width * HEIGHT / height) : WIDTH
  const left = (WIDTH - span) * (width / height <= 2 / 3 ? .66 : .57)
  const target = left + span * .27
  // The path bends to the right as it climbs toward the cabin.
  const grass = target > 221 && target < 267 ? (left + 24 <= 221 ? 221 : 267) : target
  return Math.round(Phaser.Math.Clamp(grass, left + 23, left + span - 23))
}

export function addTitleCinematic(scene: Phaser.Scene, viewport: HTMLElement) {
  const skyAndWater = scene.add.graphics().setDepth(1)
  const shadow = scene.add.graphics().setDepth(1)
  const ground = scene.add.graphics().setDepth(3)
  let character: Phaser.GameObjects.Image | undefined
  function addPortrait() {
    if (!scene.textures.exists(PORTRAIT)) return
    character = scene.add.image(x, shoesY, PORTRAIT).setOrigin(.5, 1).setDepth(2)
    lastDraw = -1
  }
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let x = 0
  let shoesY = 249
  let elapsed = 0
  let lastDraw = -1

  function drawWind(time: number) {
    shadow.clear()
    if (character) {
      shadow.fillStyle(0x10212c, .48).fillRect(x - 15, shoesY - 2, 30, 4)
        .fillRect(x - 12, shoesY + 2, 25, 1)
    }
    ground.clear()
    for (const [index, offset] of [-28, -24, -17, 6, 14, 20, 25].entries()) {
      const baseX = x + offset
      const baseY = shoesY + (index * 7) % 6
      const bend = Math.sin(time / 660 + index * .6) > .15 ? 1 : 0
      ground.fillStyle(index % 2 ? 0x426056 : 0x364f4c)
        .fillRect(baseX, baseY - 2, 1, 3)
        .fillRect(baseX + bend, baseY - 4 - index % 2, 1, 2 + index % 2)
        .fillRect(baseX - 2 + bend, baseY - 1, 2, 1)
    }

    skyAndWater.clear()
    for (const [index, [sx, sy]] of [[41, 28], [115, 48], [170, 25], [222, 37], [270, 16], [306, 49], [364, 28], [425, 31], [447, 54]].entries()) {
      const glow = .13 + .63 * ((1 + Math.cos(time / 630 + index * 2.2)) / 2) ** 4
      skyAndWater.fillStyle(0xffe0b7, glow).fillRect(sx, sy, 1, 1)
      if (glow > .62) {
        skyAndWater.fillStyle(0xf6cba6, glow * .33).fillRect(sx - 1, sy, 3, 1).fillRect(sx, sy - 1, 1, 3)
      }
    }
    for (let i = 0; i < 32; i++) {
      const warm = i >= 21
      const rippleX = warm ? 312 + i * 7 % 49 : 12 + i * 61 % 286
      const rippleY = 178 + i * 9 % (warm ? 13 : 24)
      const drift = Math.sin(time / 760 + i * 1.8)
      skyAndWater.fillStyle(warm ? 0xe4a488 : 0x8197a5, .15 + (1 + drift) * .14)
        .fillRect(rippleX + Math.round(drift * 3), rippleY, 2 + (i * 5) % 8, 1)
    }
  }

  function positionPortrait() {
    const next = foregroundX(viewport)
    if (next === x) return
    x = next
    shoesY = x <= 221 ? 249 : 258
    character?.setPosition(x, shoesY)
    lastDraw = -1
  }

  positionPortrait()
  if (scene.textures.exists(PORTRAIT)) {
    addPortrait()
  } else {
    scene.load.once(Phaser.Loader.Events.COMPLETE, addPortrait)
    scene.load.image(PORTRAIT, seatedArt)
    scene.load.start()
  }
  drawWind(0)

  const update = (_time: number, delta: number) => {
    const animate = !motion.matches
    if (animate) elapsed += delta
    const tick = animate ? Math.floor(elapsed / 85) : 0
    if (tick !== lastDraw) {
      lastDraw = tick
      drawWind(tick * 85)
    }
  }

  scene.events.on(Phaser.Scenes.Events.UPDATE, update)
  window.addEventListener('resize', positionPortrait)
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    scene.load.off(Phaser.Loader.Events.COMPLETE, addPortrait)
    scene.events.off(Phaser.Scenes.Events.UPDATE, update)
    window.removeEventListener('resize', positionPortrait)
  })
}
