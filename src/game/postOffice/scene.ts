import Phaser from 'phaser'
import tileUrl from '../../assets/house/tiles.png'
import playerUrl from '../../assets/characters/player.png'
import mailmanUrl from '../../assets/characters/mailman.png'
import { addPlayer } from '../player'
import { addNpc } from '../npc'
import { mailman } from '../npcData'
import type { GameBridge, Landmark } from '../runtime'
import { drawPostBench, drawPostCounter, drawPostPlant, drawPostRoom } from './art'

const width = 192
const height = 160
const tile = 16
const mailmanKey = 'post-office-mailman'

export function makePostOfficeScene(viewport: HTMLElement, bridge: GameBridge) {
  return {
    key: 'post-office',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists('house-tiles')) this.load.image('house-tiles', tileUrl)
      const frame = { frameWidth: 24, frameHeight: 34 }
      if (!this.textures.exists('origins-player')) this.load.spritesheet('origins-player', playerUrl, frame)
      if (!this.textures.exists(mailmanKey)) this.load.spritesheet(mailmanKey, mailmanUrl, frame)
    },
    create(this: Phaser.Scene) {
      const map = this.make.tilemap({ width: width / tile, height: height / tile, tileWidth: tile, tileHeight: tile })
      const tiles = map.addTilesetImage('house-tiles', 'house-tiles', tile, tile, 0, 0, 0)
      const collision = tiles && map.createBlankLayer('post-office-collision', tiles)
      if (!collision) return
      collision.putTilesAt(Array.from({ length: height / tile }, (_, y) => Array.from({ length: width / tile }, (_, x) =>
        x === 0 || x === 11 || y < 2 || (y === 9 && x !== 5 && x !== 6) ? 9 : -1)), 0, 0).setVisible(false)
      collision.setCollision(9)

      const furniture = [
        { key: 'post-counter', draw: drawPostCounter, width: 88, height: 40, x: 52, y: 33, foot: 70, top: 59, left: 53, right: 137 },
        ...[24, 134].map(x => ({ key: 'post-bench', draw: drawPostBench, width: 34, height: 18, x, y: 98, foot: 113, top: 108, left: x + 2, right: x + 32 })),
        ...[23, 151].map(x => ({ key: 'post-plant', draw: drawPostPlant, width: 18, height: 20, x, y: 119, foot: 138, top: 132, left: x + 4, right: x + 14 })),
      ]
      const room = { key: 'post-room', draw: drawPostRoom, width, height, x: 0, y: 0, foot: 0 }
      for (const item of [room, ...furniture]) {
        if (!this.textures.exists(item.key)) {
          const texture = this.textures.createCanvas(item.key, item.width, item.height)!
          item.draw(texture.context)
          texture.refresh()
        }
        this.add.image(item.x, item.y, item.key).setOrigin(0).setDepth(item.foot)
      }

      const hero = this.add.image(0, 0, 'origins-player').setOrigin(.5, 33 / 34)
      const npc = addNpc(this, mailman, mailmanKey, bridge, hero, collision)
      const exit: Landmark = { x: 96, y: 145, prompt: 'Exit Post Office', action: { kind: 'travel', scene: 'world', entry: 'post-door' } }
      addPlayer(this, hero, collision, [npc.landmark, exit], bridge, {
        width, height, spawn: { x: 96, y: 122, facing: 3 },
        occupied: (x, y) => npc.occupies(x, y) || furniture.some(item =>
          x + 5 > item.left && x - 5 < item.right && y >= item.top && y - 5 < item.foot),
      })

      const camera = this.cameras.main
      camera.setBackgroundColor('#3a3148')
      camera.roundPixels = true
      const resize = () => {
        if (!viewport.clientWidth || !viewport.clientHeight) return
        const aspect = viewport.clientWidth / viewport.clientHeight
        const w = Math.max(width + 8, Math.round(224 * aspect / 2) * 2)
        const h = Math.max(224, Math.round(w / aspect / 2) * 2)
        this.scale.resize(w, h)
        camera.setSize(w, h)
        camera.setScroll(Math.round((width - w) / 2), Math.round((height - h) / 2))
      }
      resize()
      const observer = new ResizeObserver(resize)
      observer.observe(viewport)
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => observer.disconnect())
    },
  }
}
