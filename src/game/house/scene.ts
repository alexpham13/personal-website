import Phaser from 'phaser'
import tilesUrl from '../../assets/house/tiles.png'
import furnitureUrl from '../../assets/house/furniture.png'
import playerUrl from '../../assets/characters/player.png'
import { addPlayer } from '../player'
import type { GameBridge } from '../runtime'
import { drawTerrain } from '../town/scenery'
import { makeRoom, ROOM_COLS, ROOM_HEIGHT, ROOM_ROWS, ROOM_TILE, ROOM_WIDTH, type HouseScene } from './map'

const TILES = 'house-tiles'
const OBJECTS = 'house-furniture'
const PLAYER = 'origins-player'
const VIEW_HEIGHT = 260

export function makeHouseScene(key: HouseScene, viewport: HTMLElement, bridge: GameBridge) {
  return {
    key,
    preload(this: Phaser.Scene) {
      if (!this.textures.exists(TILES)) this.load.image(TILES, tilesUrl)
      if (!this.textures.exists(OBJECTS)) this.load.spritesheet(OBJECTS, furnitureUrl, { frameWidth: 64, frameHeight: 64 })
      if (!this.textures.exists(PLAYER)) this.load.spritesheet(PLAYER, playerUrl, { frameWidth: 24, frameHeight: 34 })
    },
    create(this: Phaser.Scene) {
      const room = makeRoom(key, bridge.entry())
      const map = this.make.tilemap({ width: ROOM_COLS, height: ROOM_ROWS, tileWidth: ROOM_TILE, tileHeight: ROOM_TILE })
      const tiles = map.addTilesetImage(TILES, TILES, ROOM_TILE, ROOM_TILE, 0, 0, 0)
      if (!tiles) return
      const floor = map.createBlankLayer('floor', tiles)
      const collision = map.createBlankLayer('collision', tiles)
      if (!floor || !collision) return
      floor.putTilesAt(room.tiles, 0, 0)
      if (drawTerrain(this, `${key}-floor`, TILES, room.tiles)) floor.setVisible(false)
      collision.putTilesAt(room.collision, 0, 0).setVisible(false)
      collision.setCollision(9)

      const trim = this.add.graphics()
      trim.fillStyle(0x795044).fillRect(32, 45, ROOM_WIDTH - 64, 3)
      trim.fillStyle(0xd29b71).fillRect(32, 45, ROOM_WIDTH - 64, 1)
      const furnitureShadows = this.add.graphics().setDepth(2)
      for (const item of room.props) {
        if (item.hit) {
          const width = item.hit[0]
          const x = item.x - Math.floor(width / 2)
          furnitureShadows.fillStyle(0x604139, .23)
            .fillRect(x, item.y - 3, width, 5).fillRect(x + 2, item.y + 2, width - 4, 2)
        }
        this.add.image(item.x, item.y, OBJECTS, item.frame).setOrigin(.5, 1).setDepth(item.floor ? 1 : item.y)
      }
      for (const note of room.notes) {
        const paper = this.add.graphics().setPosition(note.x, note.y).setDepth(note.depth + .1)
        paper.fillStyle(0x593c39).fillRect(-6, -3, 12, 7)
        paper.fillStyle(0xffe6a8).fillRect(-5, -3, 10, 5)
        paper.fillStyle(0xb78a60).fillRect(-2, -2, 5, 1).fillRect(-3, 0, 5, 1)
      }
      const shadow = this.add.graphics().setDepth(2)
        .fillStyle(0x654337, .42).fillRect(-7, -2, 14, 3).fillRect(-5, 1, 10, 2)
      const hero = this.add.image(0, 0, PLAYER).setOrigin(.5, 33 / 34)
      addPlayer(this, hero, collision, room.landmarks, bridge, {
        width: ROOM_WIDTH, height: ROOM_HEIGHT, spawn: room.spawn,
      })

      const camera = this.cameras.main
      camera.setBackgroundColor('#302836')
      camera.roundPixels = true
      let scrollX = 0

      function track(immediate = false) {
        const targetX = camera.width >= ROOM_WIDTH ? (ROOM_WIDTH - camera.width) / 2
          : Phaser.Math.Clamp(hero.x - camera.width / 2, 0, ROOM_WIDTH - camera.width)
        scrollX = Phaser.Math.Linear(scrollX, targetX, immediate ? 1 : .22)
        camera.setScroll(Math.round(scrollX), Math.round((ROOM_HEIGHT - camera.height) / 2))
        shadow.setPosition(hero.x, hero.y)
      }

      function resize() {
        if (!viewport.clientHeight || !viewport.clientWidth) return
        const width = Math.max(2, Math.round(VIEW_HEIGHT * viewport.clientWidth / viewport.clientHeight / 2) * 2)
        camera.scene.scale.resize(width, VIEW_HEIGHT)
        camera.setSize(width, VIEW_HEIGHT)
        track(true)
      }

      resize()
      const follow = () => track()
      this.events.on(Phaser.Scenes.Events.POST_UPDATE, follow)
      const observer = new ResizeObserver(resize)
      observer.observe(viewport)
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        observer.disconnect()
        this.events.off(Phaser.Scenes.Events.POST_UPDATE, follow)
      })
    },
  }
}
