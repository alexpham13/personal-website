import Phaser from 'phaser'
import terrainSheet from '../../assets/town/terrain.png'
import objectSheet from '../../assets/town/objects.png'
import mckennaSprite from '../../assets/characters/mckenna.png'
import mikeSprite from '../../assets/characters/mike.png'
import { drawPostExterior } from '../postOffice/art'
import { drawUniversityExterior } from '../university/art'
import rickySprite from '../../assets/characters/ricky.png'
import { addNpc } from '../npc'
import caretakerSprite from '../../assets/characters/caretaker.png'
import { addBackyard } from '../encounter/backyard'
import { backyardReturn, grassEncounter, insideGrass } from '../encounter/mechanics'
import { backyardCaretaker, mckenna, mike, ricky } from '../npcData'
import playerSheet from '../../assets/characters/player.png'
import type { GameBridge } from '../runtime'
import { drawOfficeExterior } from '../office/art'
import { drawLabExterior } from '../lab/art'
import { addPlayer } from '../player'
import { COLUMNS, LAB_DOOR, OFFICE_DOOR, POST_DOOR, UNIVERSITY_DOOR, makeTownData, ROWS, TILE, TOWN_HEIGHT, TOWN_WIDTH, SPAWN } from './map'
import { drawPondDetails } from './willowPond'
import { addNameplate, drawAmbient, drawTerrain, propShadow } from './scenery'

const GROUND = 'origins-ground'
const LANDSCAPE = 'origins-landscape'
const PROPS = 'origins-props'
const MIKE = 'origins-mike'
const MCKENNA = 'origins-mckenna'
const RICKY = 'origins-ricky'
const PLAYER = 'origins-player'
const VIEW_HEIGHT = 386
const MAX_VIEW_WIDTH = 960
const WOODLAND_MARGIN = 224

export function makeTownScene(viewport: HTMLElement, bridge: GameBridge) {
  return {
    key: 'world',
    preload(this: Phaser.Scene) {
      if (!this.textures.exists(GROUND)) this.load.image(GROUND, terrainSheet)
      if (!this.textures.exists(PROPS)) this.load.spritesheet(PROPS, objectSheet, { frameWidth: 80, frameHeight: 80 })
      if (!this.textures.exists('backyard-caretaker')) this.load.spritesheet('backyard-caretaker', caretakerSprite, { frameWidth: 24, frameHeight: 34 })
      if (!this.textures.exists(MCKENNA)) this.load.spritesheet(MCKENNA, mckennaSprite, { frameWidth: 24, frameHeight: 34 })
      if (!this.textures.exists(MIKE)) this.load.spritesheet(MIKE, mikeSprite, { frameWidth: 24, frameHeight: 34 })
      if (!this.textures.exists(RICKY)) this.load.spritesheet(RICKY, rickySprite, { frameWidth: 24, frameHeight: 34 })
      if (!this.textures.exists(PLAYER)) this.load.spritesheet(PLAYER, playerSheet, { frameWidth: 24, frameHeight: 34 })
    },
    create(this: Phaser.Scene) {
      const data = makeTownData()
      const map = this.make.tilemap({ width: COLUMNS, height: ROWS, tileWidth: TILE, tileHeight: TILE })
      const tiles = map.addTilesetImage(GROUND, GROUND, TILE, TILE, 0, 0, 0)
      if (!tiles) return
      const terrain = map.createBlankLayer('terrain', tiles)
      const decoration = map.createBlankLayer('decoration', tiles)
      const collision = map.createBlankLayer('collision', tiles)
      const foreground = map.createBlankLayer('foreground', tiles)
      if (!terrain || !decoration || !collision || !foreground) return
      terrain.putTilesAt(data.terrain, 0, 0)
      if (drawTerrain(this, LANDSCAPE, GROUND, data.terrain)) terrain.setVisible(false)
      decoration.putTilesAt(data.decoration, 0, 0).setDepth(1)
      collision.putTilesAt(data.collision, 0, 0).setVisible(false)
      collision.setCollision(37)
      foreground.putTilesAt(data.foreground, 0, 0).setDepth(TOWN_HEIGHT + 3)

      // Continue the tree line beyond the playable edges when a wide screen can see them.
      for (let column = 0; column < 7; column++) {
        for (let row = 0; row <= 15; row++) {
          const distance = 13 + column * 32 + row % 3 * 4
          const y = 21 + row * 32 + column % 3 * 8
          const frame = (column + row * 2) % 3 === 0 ? 7 : 6
          this.add.image(-distance, y, PROPS, frame).setOrigin(.5, 1).setDepth(y - 1)
          const eastY = y + (row * 5 + column * 7) % 15 - 5
          this.add.image(TOWN_WIDTH + distance + row % 4 * 3, eastY, PROPS, frame === 6 && row % 4 === 0 ? 7 : frame)
            .setOrigin(.5, 1).setDepth(eastY - 1)
        }
      }

      const shadows = this.add.graphics().setDepth(.5)
      const labTextures = [0, 1, 2].map((phase) => {
        const key = `developer-lab-exterior-${phase}`
        if (!this.textures.exists(key)) {
          const texture = this.textures.createCanvas(key, 80, 80)!
          drawLabExterior(texture.context, phase)
          texture.refresh()
        }
        return key
      })
      const exterior = this.add.image(LAB_DOOR.x, LAB_DOOR.y, labTextures[1]).setOrigin(.5, 1).setDepth(LAB_DOOR.y)
      const officeTexture = 'office-exterior'
      if (!this.textures.exists(officeTexture)) {
        const texture = this.textures.createCanvas(officeTexture, 80, 80)!
        drawOfficeExterior(texture.context)
        texture.refresh()
      }
      this.add.image(OFFICE_DOOR.x, OFFICE_DOOR.y, officeTexture).setOrigin(.5, 1).setDepth(OFFICE_DOOR.y)
      const universityTexture = 'university-exterior'
      if (!this.textures.exists(universityTexture)) {
        const texture = this.textures.createCanvas(universityTexture, 80, 80)!
        drawUniversityExterior(texture.context)
        texture.refresh()
      }
      this.add.image(UNIVERSITY_DOOR.x, UNIVERSITY_DOOR.y, universityTexture)
        .setOrigin(.5, 1).setDepth(UNIVERSITY_DOOR.y)
      const postTexture = 'post-office-exterior'
      if (!this.textures.exists(postTexture)) {
        const texture = this.textures.createCanvas(postTexture, 80, 80)!
        drawPostExterior(texture.context)
        texture.refresh()
      }
      this.add.image(POST_DOOR.x, POST_DOOR.y, postTexture).setOrigin(.5, 1).setDepth(POST_DOOR.y)
      const fountains: Phaser.GameObjects.Image[] = []
      for (const prop of data.props) {
        propShadow(shadows, prop)
        if (prop.label) addNameplate(this, prop)
        if (![1, 2, 3, 4].includes(prop.frame) && (!prop.label || prop.frame !== 12)) {
          const object = this.add.image(prop.x, prop.y, PROPS, prop.frame).setOrigin(.5, 1).setDepth(prop.y)
          if (prop.frame === 8) fountains.push(object)
        }
      }

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
      const ambient = this.add.graphics().setDepth(1.25)
      drawAmbient(ambient, data.ripples, 0, false)
      drawPondDetails(ambient, 0, false)
      const frames = [8, 18, 19]
      let phase = 0
      let sceneTime = 0
      this.time.addEvent({
        delay: 100,
        loop: true,
        callback: () => {
          if (!motion.matches) sceneTime += 100
          drawAmbient(ambient, data.ripples, sceneTime, !motion.matches)
          drawPondDetails(ambient, sceneTime, !motion.matches)
        },
      })
      this.time.addEvent({
        delay: 290,
        loop: true,
        callback: () => {
          if (motion.matches) return
          phase = (phase + 1) % frames.length
          for (const fountain of fountains) fountain.setFrame(frames[phase])
          for (const [index, flower] of data.flowers.entries()) {
            decoration.putTileAt(38 + (index + phase) % 3, flower.x, flower.y, false)
          }
          for (const [index, tuft] of data.grassTufts.entries()) {
            const frame = (index + phase) % 3 === 0 ? 66 + tuft.frame - 41 : tuft.frame
            decoration.putTileAt(frame, tuft.x, tuft.y, false)
          }
        },
      })

      let dishPhase = 0
      this.time.addEvent({ delay: 760, loop: true, callback: () => {
        if (motion.matches) return
        dishPhase = (dishPhase + 1) % 4
        exterior.setTexture(labTextures[[1, 2, 1, 0][dishPhase]])
      } })

      const hero = this.add.image(0, 0, PLAYER, 12).setOrigin(.5, 33 / 34)
      const entry = bridge.entry()
      const spawn = entry === 'backyard' ? backyardReturn
        : entry === 'house-door' ? { x: 120, y: 155, facing: 0 as const }
        : entry === 'lab-door' ? { x: LAB_DOOR.x, y: LAB_DOOR.y + 13, facing: 0 as const }
        : entry === 'office-door' ? { x: OFFICE_DOOR.x, y: OFFICE_DOOR.y + 16, facing: 0 as const }
        : entry === 'post-door' ? { x: POST_DOOR.x, y: POST_DOOR.y + 14, facing: 0 as const }
        : entry === 'university-door' ? { x: UNIVERSITY_DOOR.x, y: UNIVERSITY_DOOR.y + 14, facing: 0 as const }
        : { ...SPAWN, facing: 3 as const }
      hero.setPosition(spawn.x, spawn.y)
      const residents = [[ricky, RICKY], [mike, MIKE], [mckenna, MCKENNA], [backyardCaretaker, 'backyard-caretaker']] as const
      const npcs = residents.map(([definition, texture]) => addNpc(this, definition, texture, bridge))
      const checkEncounter = grassEncounter(bridge.progress().encounter)
      const rustle = addBackyard(this, motion)
      addPlayer(this, hero, collision, [...data.landmarks, ...npcs.map(({ landmark }) => landmark)], bridge, {
        onMove: (fromX, fromY, x, y) => {
          if (insideGrass(x, y)) rustle(x, y, x - fromX)
          if (checkEncounter(fromX, fromY, x, y)) bridge.interact({ kind: 'encounter' })
        },
        occupied: (x, y) => npcs.some((npc) => npc.occupies(x, y)),
        width: TOWN_WIDTH, height: TOWN_HEIGHT,
        spawn,
      })
      const heroShadow = this.add.graphics().setDepth(.75)
        .fillStyle(0x2f4638, .32).fillRect(-7, -2, 15, 4).fillRect(-4, 2, 13, 2)
        .fillStyle(0x25382c, .24).fillRect(-6, -1, 12, 2)

      const camera = this.cameras.main
      camera.setBackgroundColor('#63aa55')
      let scrollX = hero.x - camera.width / 2
      let scrollY = hero.y - 12 - camera.height / 2
      let side = 0

      function followPlayer(immediate = false) {
        heroShadow.setPosition(hero.x, hero.y)
        const blend = immediate ? 1 : .17
        const targetX = Phaser.Math.Clamp(hero.x - camera.width / 2, -side, TOWN_WIDTH + side - camera.width)
        const targetY = Phaser.Math.Clamp(hero.y - 12 - camera.height / 2, 0, TOWN_HEIGHT - camera.height)
        scrollX = Phaser.Math.Linear(scrollX, targetX, blend)
        scrollY = Phaser.Math.Linear(scrollY, targetY, blend)
        // Keep fractional tracking state, but draw every tile at a whole canvas pixel.
        camera.setScroll(Math.round(scrollX), Math.round(scrollY))
      }

      const touchViewport = window.matchMedia('(any-pointer: coarse)')
      function fitCamera() {
        if (!viewport.clientHeight || !viewport.clientWidth) return
        const aspect = viewport.clientWidth / viewport.clientHeight
        const viewHeight = touchViewport.matches && viewport.clientHeight < 320 ? 256 : VIEW_HEIGHT
        const width = Math.max(2, Math.min(MAX_VIEW_WIDTH, Math.round(viewHeight * aspect / 2) * 2))
        const height = Math.max(2, Math.min(viewHeight, Math.round(width / aspect / 2) * 2))
        // Increase the native view without resampling map pixels inside Phaser.
        camera.scene.scale.resize(width, height)
        camera.setSize(width, height)
        side = Math.min(WOODLAND_MARGIN, Math.max(0, (width - TOWN_WIDTH) / 2))
        camera.setBounds(-side, 0, TOWN_WIDTH + side * 2, TOWN_HEIGHT)
        followPlayer(true)
      }
      fitCamera()
      camera.roundPixels = true
      const follow = () => followPlayer()
      this.events.on(Phaser.Scenes.Events.POST_UPDATE, follow)
      const observer = new ResizeObserver(fitCamera)
      observer.observe(viewport)
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        observer.disconnect()
        this.events.off(Phaser.Scenes.Events.POST_UPDATE, follow)
      })
    },
  }
}
