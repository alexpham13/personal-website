import Phaser from 'phaser'
import tileUrl from '../../assets/house/tiles.png'
import playerUrl from '../../assets/characters/player.png'
import { officeExperience } from '../../portfolioData'
import { addPlayer } from '../player'
import type { GameBridge, Landmark, Story } from '../runtime'
import { addLabNameplate as addNameplate } from '../town/scenery'
import { drawOfficeProp } from './art'
import { OFFICE_COLS, OFFICE_EXIT, OFFICE_HEIGHT, OFFICE_ROWS, OFFICE_SPAWN, OFFICE_TILE, OFFICE_WIDTH, officeCollision, stations } from './map'

export function makeOfficeScene(viewport: HTMLElement, bridge: GameBridge) {
  return {
    key: 'office',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists('house-tiles')) this.load.image('house-tiles', tileUrl)
      if (!this.textures.exists('origins-player')) this.load.spritesheet('origins-player', playerUrl, { frameWidth: 24, frameHeight: 34 })
    },
    create(this: Phaser.Scene) {
      const map = this.make.tilemap({ width: OFFICE_COLS, height: OFFICE_ROWS, tileWidth: OFFICE_TILE, tileHeight: OFFICE_TILE })
      const tiles = map.addTilesetImage('house-tiles', 'house-tiles', OFFICE_TILE, OFFICE_TILE, 0, 0, 0)
      const collision = tiles && map.createBlankLayer('office-collision', tiles)
      if (!collision) return
      collision.putTilesAt(officeCollision(), 0, 0).setVisible(false)
      collision.setCollision(9)

      const floor = this.add.graphics()
      floor.fillStyle(0x858996).fillRect(0, 0, OFFICE_WIDTH, OFFICE_HEIGHT)
      for (let y = 32; y < 144; y += 16) {
        for (let x = 16; x < 176; x += 16) {
          const across = (x + y) % 32 === 0
          floor.fillStyle(across ? 0x9d9da2 : 0x93969e).fillRect(x, y, 15, 15)
          floor.fillStyle(across ? 0xa2a2a7 : 0x9b9da5)
          for (let i = 3; i < 13; i += 4) {
            if (across) floor.fillRect(x + 2, y + i, 11, 1)
            else floor.fillRect(x + i, y + 2, 1, 11)
          }
        }
      }
      floor.fillStyle(0x46546a).fillRect(0, 0, 16, 160).fillRect(176, 0, 16, 160)
        .fillRect(0, 144, 80, 16).fillRect(112, 144, 80, 16)
      floor.fillStyle(0xe4e5e3).fillRect(16, 0, 160, 28)
      floor.fillStyle(0xf4f3ec).fillRect(16, 0, 160, 4)
      floor.fillStyle(0x46546a).fillRect(16, 27, 160, 5)
      floor.fillStyle(0x717e91).fillRect(16, 27, 160, 1)
      for (const x of [24, 125]) {
        floor.fillStyle(0x5b6d83).fillRect(x, 17, 43, 12)
        floor.fillStyle(0x9bb8c4).fillRect(x + 1, 18, 41, 9)
        floor.fillStyle(0xd7e5e2).fillRect(x + 2, 19, 38, 2)
        floor.fillStyle(0xb6cbd2).fillRect(x + 4, 21, 10, 4).fillRect(x + 26, 21, 9, 4)
        floor.fillStyle(0x667c93).fillRect(x + 20, 18, 2, 9)
      }
      // Whiteboard and clock share the back wall without adding obstacles.
      floor.fillStyle(0x788598).fillRect(82, 13, 29, 14)
      floor.fillStyle(0xf7f4e9).fillRect(83, 14, 27, 11)
      floor.fillStyle(0x647b83).fillRect(86, 17, 8, 1).fillRect(86, 20, 6, 1)
      floor.fillStyle(0xa77a5d).fillRect(98, 19, 2, 4).fillRect(102, 17, 2, 6)
      floor.fillStyle(0x405069).fillRect(92, 2, 9, 9)
      floor.fillStyle(0xf4f0e4).fillRect(93, 3, 7, 7)
      floor.fillStyle(0x405069).fillRect(96, 4, 1, 4).fillRect(96, 6, 3, 1)
      floor.fillStyle(0x586580).fillRect(78, 119, 36, 24)
      floor.fillStyle(0x74819a).fillRect(80, 121, 32, 20)
      floor.fillStyle(0xaebac5).fillRect(80, 144, 32, 4)
      for (const x of [18, 174]) {
        floor.fillStyle(0x704b40).fillRect(x - 5, 87, 10, 7)
        floor.fillStyle(0xc09068).fillRect(x - 4, 88, 8, 5)
        floor.fillStyle(0x536a4b).fillRect(x - 6, 82, 12, 6).fillRect(x - 3, 78, 7, 5)
        floor.fillStyle(0x859264).fillRect(x - 2, 78, 3, 6)
      }

      const animated: { image: Phaser.GameObjects.Image; frames: string[] }[] = []
      const display = (kind: Parameters<typeof drawOfficeProp>[1], x: number, y: number, width: number) => {
        const moving = kind === 'it' || kind === 'racing'
        const frames = Array.from({ length: moving ? 3 : 1 }, (_, phase) => {
          const key = `office-${kind}-${phase}`
          if (!this.textures.exists(key)) {
            const texture = this.textures.createCanvas(key, 48, 38)!
            drawOfficeProp(texture.context, kind, phase)
            texture.refresh()
          }
          return key
        })
        floor.fillStyle(0x444a59, .31).fillRect(x - width / 2 + 2, y - 3, width - 4, 5)
        const image = this.add.image(x, y, frames[0]).setOrigin(.5, 1).setDepth(y)
        if (moving) animated.push({ image, frames })
      }
      display('reception', 40, 113, 44)

      const landmarks: Landmark[] = stations.map(({ id, x, y, width, marker, labelY, labels, prompt }) => {
        display(id, x, y, width)
        addNameplate(this, x, labelY, labels)
        let story: Story
        if (id === 'resume') {
          story = { title: 'Résumé', paragraphs: ['View or download my résumé.'], resume: true }
        } else {
          const experience = officeExperience[id]
          story = { title: experience.organization, paragraphs: [experience.detail], experience: id }
        }
        return { x, y, prompt, marker: { kind: 'portfolio', y: marker, width }, action: { kind: 'story', story } }
      })
      landmarks.push({ ...OFFICE_EXIT, prompt: 'Exit the Office', action: { kind: 'travel', scene: 'world', entry: 'office-door' } })

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      let phase = 0
      this.time.addEvent({ delay: 620, loop: true, callback: () => {
        if (motion.matches) return
        phase = (phase + 1) % 3
        for (const { image, frames } of animated) image.setTexture(frames[phase])
      } })

      const shadow = this.add.graphics().setDepth(2).fillStyle(0x59443e, .32).fillRect(-6, -2, 12, 4)
      const hero = this.add.image(0, 0, 'origins-player').setOrigin(.5, 33 / 34)
      addPlayer(this, hero, collision, landmarks, bridge, { width: OFFICE_WIDTH, height: OFFICE_HEIGHT, spawn: OFFICE_SPAWN })
      const camera = this.cameras.main
      camera.setBackgroundColor('#352b34')
      camera.roundPixels = true
      const track = () => shadow.setPosition(hero.x, hero.y)
      const resize = () => {
        if (!viewport.clientWidth || !viewport.clientHeight) return
        const aspect = viewport.clientWidth / viewport.clientHeight
        const width = Math.max(OFFICE_WIDTH + 8, Math.round(224 * aspect / 2) * 2)
        const height = Math.max(224, Math.round(width / aspect / 2) * 2)
        this.scale.resize(width, height)
        camera.setSize(width, height)
        camera.setScroll(Math.round((OFFICE_WIDTH - width) / 2), Math.round((OFFICE_HEIGHT - height) / 2))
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
