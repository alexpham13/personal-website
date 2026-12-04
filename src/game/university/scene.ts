import Phaser from 'phaser'
import tileUrl from '../../assets/house/tiles.png'
import playerUrl from '../../assets/characters/player.png'
import { universityStories } from '../../portfolioData'
import { addPlayer } from '../player'
import type { GameBridge, Landmark } from '../runtime'
import { drawClassroomProp, drawClassroomWall } from './art'
import { UNIVERSITY_COLS, UNIVERSITY_EXIT, UNIVERSITY_HEIGHT, UNIVERSITY_ROWS, UNIVERSITY_SPAWN, UNIVERSITY_TILE, UNIVERSITY_WIDTH, classroomOccupied, stations, studentDesks, universityCollision } from './map'

export function makeUniversityScene(viewport: HTMLElement, bridge: GameBridge) {
  return {
    key: 'university',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists('house-tiles')) this.load.image('house-tiles', tileUrl)
      if (!this.textures.exists('origins-player')) this.load.spritesheet('origins-player', playerUrl, { frameWidth: 24, frameHeight: 34 })
    },
    create(this: Phaser.Scene) {
      const map = this.make.tilemap({ width: UNIVERSITY_COLS, height: UNIVERSITY_ROWS, tileWidth: UNIVERSITY_TILE, tileHeight: UNIVERSITY_TILE })
      const tiles = map.addTilesetImage('house-tiles', 'house-tiles', UNIVERSITY_TILE, UNIVERSITY_TILE, 0, 0, 0)
      const collision = tiles && map.createBlankLayer('university-collision', tiles)
      if (!collision) return
      collision.putTilesAt(universityCollision(), 0, 0).setVisible(false)
      collision.setCollision(9)

      const floor = this.add.graphics()
      floor.fillStyle(0x413c4b).fillRect(0, 0, UNIVERSITY_WIDTH, UNIVERSITY_HEIGHT)
      floor.fillStyle(0xafa798).fillRect(16, 30, 160, 114)
      const terrazzo = [0xc9c2b1, 0xc5bdac, 0xc7bfae, 0xc3bcab]
      for (let y = 32; y < 144; y += 8) {
        for (let x = 16; x < 176; x += 8) {
          const variant = ((x * 7 ^ y * 13) >> 3) & 3
          floor.fillStyle(terrazzo[variant]).fillRect(x, y, 8, 8)
          floor.fillStyle(0xbab1a0).fillRect(x, y + 7, 8, 1)
          floor.fillStyle(0xbab1a0).fillRect(x + 7, y, 1, 7)
          floor.fillStyle(0xd6ccba).fillRect(x + 2 + variant, y + 2, 1, 1)
          floor.fillStyle(0xada597, .55).fillRect(x + 1, y + 4 + variant % 2, 1, 1)
        }
      }
      floor.fillStyle(0x776184).fillRect(82, 129, 28, 15)
      floor.fillStyle(0xc9a163).fillRect(84, 131, 24, 11)
      floor.fillStyle(0x675176).fillRect(85, 132, 22, 9)
      floor.fillStyle(0xa29582).fillRect(80, 144, 32, 16)
      floor.fillStyle(0xddd0b9).fillRect(80, 144, 32, 2)
      floor.fillStyle(0x736858).fillRect(80, 157, 32, 3)

      if (!this.textures.exists('university-wall')) {
        const wall = this.textures.createCanvas('university-wall', UNIVERSITY_WIDTH, 32)!
        drawClassroomWall(wall.context)
        wall.refresh()
      }
      this.add.image(0, 0, 'university-wall').setOrigin(0)
      const prop = (id: Parameters<typeof drawClassroomProp>[1], x: number, y: number, width: number) => {
        const key = `university-${id}`
        if (!this.textures.exists(key)) {
          const texture = this.textures.createCanvas(key, 48, 38)!
          drawClassroomProp(texture.context, id)
          texture.refresh()
        }
        floor.fillStyle(0x57514c, .23).fillRect(x - width / 2 + 2, y - 5, width - 1, 7)
        floor.fillStyle(0x57514c, .16).fillRect(x - width / 2 + 4, y + 2, width - 4, 2)
        this.add.image(x, y, key).setOrigin(.5, 1).setDepth(y)
      }
      for (const desk of studentDesks) prop('desk', desk.x, desk.y, 22)

      const landmarks: Landmark[] = stations.map(({ id, x, y, markerX, marker, width, prompt }) => {
        if (id !== 'coursework') prop(id, x, y, width)
        return { x, y, prompt, marker: { kind: 'portfolio', x: markerX, y: marker, width }, action: { kind: 'story', story: universityStories[id] } }
      })
      landmarks.push({ ...UNIVERSITY_EXIT, prompt: 'Exit University', action: { kind: 'travel', scene: 'world', entry: 'university-door' } })

      const shadow = this.add.graphics().setDepth(2).fillStyle(0x59443e, .32).fillRect(-6, -2, 12, 4)
      const hero = this.add.image(0, 0, 'origins-player').setOrigin(.5, 33 / 34)
      addPlayer(this, hero, collision, landmarks, bridge, { width: UNIVERSITY_WIDTH, height: UNIVERSITY_HEIGHT, spawn: UNIVERSITY_SPAWN, occupied: classroomOccupied })
      const camera = this.cameras.main
      camera.setBackgroundColor('#30263e')
      camera.roundPixels = true
      const track = () => shadow.setPosition(hero.x, hero.y)
      const resize = () => {
        if (!viewport.clientWidth || !viewport.clientHeight) return
        const aspect = viewport.clientWidth / viewport.clientHeight
        const width = Math.max(UNIVERSITY_WIDTH + 8, Math.round(224 * aspect / 2) * 2)
        const height = Math.max(224, Math.round(width / aspect / 2) * 2)
        this.scale.resize(width, height)
        camera.setSize(width, height)
        camera.setScroll(Math.round((UNIVERSITY_WIDTH - width) / 2), Math.round((UNIVERSITY_HEIGHT - height) / 2))
      }
      resize()
      track()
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
