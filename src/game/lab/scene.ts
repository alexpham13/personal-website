import Phaser from 'phaser'
import tileUrl from '../../assets/house/tiles.png'
import playerUrl from '../../assets/characters/player.png'
import { labProjects } from '../../portfolioData'
import { addLabNameplate } from '../town/scenery'
import { addPlayer } from '../player'
import type { GameBridge, Landmark } from '../runtime'
import { drawServer, drawStation, STATION_FRAMES } from './art'
import { LAB_COLS, LAB_EXIT, LAB_HEIGHT, LAB_ROWS, LAB_TILE, LAB_WIDTH, labCollision, workstations } from './map'

const COLLISION = 'house-tiles'
const PLAYER = 'origins-player'
const VIEW_HEIGHT = 242
const stationLabels = {
  interntrack: ['INTERNTRACK AI'],
  mixer: ['VOLUME MIXER'],
  clipboard: ['CLIPBOARD', 'HISTORY'],
  mnist: ['MNIST CLASSIFIER'],
  mathlens: ['MATHLENS'],
  agar: ['AGAR.IO', 'CLONE'],
} as const

export function makeLabScene(viewport: HTMLElement, bridge: GameBridge) {
  return {
    key: 'lab',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists(COLLISION)) this.load.image(COLLISION, tileUrl)
      if (!this.textures.exists(PLAYER)) this.load.spritesheet(PLAYER, playerUrl, { frameWidth: 24, frameHeight: 34 })
    },
    create(this: Phaser.Scene) {
      const map = this.make.tilemap({ width: LAB_COLS, height: LAB_ROWS, tileWidth: LAB_TILE, tileHeight: LAB_TILE })
      const tileset = map.addTilesetImage(COLLISION, COLLISION, LAB_TILE, LAB_TILE, 0, 0, 0)
      if (!tileset) return
      const collision = map.createBlankLayer('collision', tileset)
      if (!collision) return
      collision.putTilesAt(labCollision(), 0, 0).setVisible(false)
      collision.setCollision(9)

      const floor = this.add.graphics()
      for (let row = 0; row < LAB_ROWS; row++) {
        for (let col = 0; col < LAB_COLS; col++) {
          const x = col * LAB_TILE
          const y = row * LAB_TILE
          const edge = col === 0 || col === LAB_COLS - 1
          const doorway = row === LAB_ROWS - 1 && (col === 6 || col === 7)
          const colors = [0xa1b3bc, 0x99adb8, 0xa7b8c0]
          floor.fillStyle(edge ? 0x43586e : colors[(col * 7 + row * 11) % colors.length]).fillRect(x, y, LAB_TILE, LAB_TILE)
          floor.fillStyle(edge ? 0x647a8b : 0xbdc9ca).fillRect(x + 1, y + 1, 14, 1)
          floor.fillStyle(0x748b9c).fillRect(x, y + 15, 16, 1).fillRect(x + 15, y, 1, 16)
          if (row === LAB_ROWS - 1 && !doorway) floor.fillStyle(0x43586e).fillRect(x, y, 16, 16)
        }
      }
      floor.fillStyle(0x354960).fillRect(0, 0, LAB_WIDTH, 9)
      floor.fillStyle(0xc3cdd0).fillRect(16, 9, LAB_WIDTH - 32, 18)
      floor.fillStyle(0x4c7291).fillRect(16, 27, LAB_WIDTH - 32, 5)
      floor.fillStyle(0x77a4af).fillRect(16, 27, LAB_WIDTH - 32, 2)
      for (const x of [32, 86, 140]) {
        floor.fillStyle(0x45647d).fillRect(x, 12, 36, 11)
        floor.fillStyle(0x79a9bc).fillRect(x + 1, 13, 34, 8)
        floor.fillStyle(0xbde0dd).fillRect(x + 2, 14, 11, 1).fillRect(x + 20, 14, 10, 1)
        floor.fillStyle(0x45647d).fillRect(x + 17, 13, 2, 8)
      }
      floor.fillStyle(0x526b83).fillRect(96, 159, 32, 7)
      floor.fillStyle(0x88b8be).fillRect(96, 159, 32, 2)

      const landmarks: Landmark[] = []
      const screens: { textures: string[]; sprite: Phaser.GameObjects.Image }[] = []
      const display = (id: string, x: number, y: number, width: number, paint: (context: CanvasRenderingContext2D, phase: number) => void) => {
        const textures = Array.from({ length: STATION_FRAMES }, (_, phase) => {
          const key = `lab-${id}-${phase}`
          if (!this.textures.exists(key)) {
            const texture = this.textures.createCanvas(key, width, 38)!
            paint(texture.context, phase)
            texture.refresh()
          }
          return key
        })
        const sprite = this.add.image(x, y, textures[0]).setOrigin(.5, 1).setDepth(y)
        screens.push({ textures, sprite })
      }
      for (const station of workstations) {
        const { id, x, y, width } = station
        floor.fillStyle(0x506778, .42).fillRect(x - width / 2 + 2, y - 3, width - 4, 6)
        display(id, x, y, 48, (context, phase) => drawStation(context, id, phase))
        const rearBench = y < 80
        addLabNameplate(this, x, rearBench ? 4 : y + 3, stationLabels[id])
        const project = labProjects[id]
        landmarks.push({
          x, y, prompt: `View ${project.title}`,
          marker: { kind: 'portfolio', y: y - (rearBench ? 32 : 36), width },
          action: { kind: 'story', story: { title: project.title, paragraphs: [project.story], project: id } },
        })
      }
      display('server', 204, 39, 26, drawServer)
      landmarks.push({ ...LAB_EXIT, prompt: 'Exit Developer Lab', action: { kind: 'travel', scene: 'world', entry: 'lab-door' } })

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      let phase = 0
      this.time.addEvent({ delay: 420, loop: true, callback: () => {
        if (motion.matches) return
        phase = (phase + 1) % STATION_FRAMES
        for (const { sprite, textures } of screens) sprite.setTexture(textures[phase])
      } })

      const shadow = this.add.graphics().setDepth(2).fillStyle(0x354960, .35).fillRect(-6, -2, 12, 4)
      const hero = this.add.image(0, 0, PLAYER).setOrigin(.5, 33 / 34)
      addPlayer(this, hero, collision, landmarks, bridge, { width: LAB_WIDTH, height: LAB_HEIGHT, spawn: { x: LAB_EXIT.x, y: 145, facing: 3 } })

      const camera = this.cameras.main
      camera.setBackgroundColor('#293446')
      camera.roundPixels = true
      const track = () => {
        const x = camera.width >= LAB_WIDTH ? (LAB_WIDTH - camera.width) / 2
          : Phaser.Math.Clamp(hero.x - camera.width / 2, 0, LAB_WIDTH - camera.width)
        camera.setScroll(Math.round(x), Math.round((LAB_HEIGHT - camera.height) / 2))
        shadow.setPosition(hero.x, hero.y)
      }
      const resize = () => {
        if (!viewport.clientWidth || !viewport.clientHeight) return
        const width = Math.max(2, Math.round(VIEW_HEIGHT * viewport.clientWidth / viewport.clientHeight / 2) * 2)
        this.scale.resize(width, VIEW_HEIGHT)
        camera.setSize(width, VIEW_HEIGHT)
        track()
      }
      resize()
      this.events.on(Phaser.Scenes.Events.POST_UPDATE, track)
      const observer = new ResizeObserver(resize)
      observer.observe(viewport)
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        observer.disconnect()
        this.events.off(Phaser.Scenes.Events.POST_UPDATE, track)
      })
    },
  }
}
