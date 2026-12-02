import Phaser from 'phaser'
import playerSheet from '../assets/characters/player.png'
import { HEIGHT, WIDTH } from './art'

const TEXTURE = 'trailhead-player'
const FRAME_WIDTH = 24
const FRAME_HEIGHT = 34
const SPEED = 62
const STEP_MS = 125
const SPAWN_X = 238
const SPAWN_Y = 145

const directions = [
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: -1 },
]
const bindings = new Map([
  ['arrowdown', 0], ['s', 0],
  ['arrowleft', 1], ['a', 1],
  ['arrowright', 2], ['d', 2],
  ['arrowup', 3], ['w', 3],
])

function visibleBounds(viewport: HTMLElement, dialogue: HTMLElement | null) {
  // Convert the existing canvas cover crop and dialogue position into scene coordinates.
  const width = viewport.clientWidth
  const height = viewport.clientHeight
  const scale = Math.max(width / WIDTH, height / HEIGHT)
  const visibleWidth = width / scale
  const visibleHeight = height / scale
  const left = (WIDTH - visibleWidth) * (width / height <= 2 / 3 ? .5 : .57)
  const top = (HEIGHT - visibleHeight) / 2
  const bottom = dialogue
    ? top + (dialogue.getBoundingClientRect().top - viewport.getBoundingClientRect().top) / scale
    : top + visibleHeight
  const minY = top + FRAME_HEIGHT + 3
  return { minX: left + 13, maxX: left + visibleWidth - 13, minY, maxY: Math.max(minY, bottom - 5) }
}

export function addPlayer(scene: Phaser.Scene, viewport: HTMLElement) {
  let player: Phaser.GameObjects.Image | undefined
  function addSprite() {
    if (!scene.textures.exists(TEXTURE)) return
    player = scene.add.image(SPAWN_X, SPAWN_Y, TEXTURE, 0).setOrigin(.5, 33 / FRAME_HEIGHT).setDepth(1)
  }

  if (scene.textures.exists(TEXTURE)) {
    addSprite()
  } else {
    scene.load.once(Phaser.Loader.Events.COMPLETE, addSprite)
    scene.load.spritesheet(TEXTURE, playerSheet, { frameWidth: FRAME_WIDTH, frameHeight: FRAME_HEIGHT })
    scene.load.start()
  }

  const heldKeys = new Set<string>()
  const dialogue = viewport.parentElement?.querySelector<HTMLElement>('.dialogue') ?? null
  let bounds = visibleBounds(viewport, dialogue)
  let facing = 0
  let walkingTime = 0
  let wasWalking = false
  let x = SPAWN_X
  let y = SPAWN_Y

  const observer = new ResizeObserver(() => { bounds = visibleBounds(viewport, dialogue) })
  observer.observe(viewport)
  if (dialogue) observer.observe(dialogue)

  function onKeyDown(event: KeyboardEvent) {
    const key = event.key.toLowerCase()
    if (!bindings.has(key) || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented
      || (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable]'))) return
    event.preventDefault()
    if (!event.repeat) heldKeys.add(key)
  }

  const onKeyUp = (event: KeyboardEvent) => heldKeys.delete(event.key.toLowerCase())
  const clearKeys = () => heldKeys.clear()

  const update = (_time: number, delta: number) => {
    if (!player) return
    let direction: number | undefined
    for (const key of heldKeys) direction = bindings.get(key)
    const previousX = x
    const previousY = y

    if (direction !== undefined) {
      if (facing !== direction) walkingTime = 0
      facing = direction
      const vector = directions[facing]
      const distance = SPEED * delta / 1000
      x = Phaser.Math.Clamp(x + vector.x * distance, bounds.minX, bounds.maxX)
      y = Phaser.Math.Clamp(y + vector.y * distance, bounds.minY, bounds.maxY)
    } else {
      x = Phaser.Math.Clamp(x, bounds.minX, bounds.maxX)
      y = Phaser.Math.Clamp(y, bounds.minY, bounds.maxY)
    }

    const walking = direction !== undefined && (x !== previousX || y !== previousY)
    walkingTime = walking && wasWalking ? walkingTime + delta : 0
    wasWalking = walking
    const frame = walking ? 1 + Math.floor(walkingTime / STEP_MS) % 3 : 0
    player.setPosition(Math.round(x), Math.round(y)).setFrame(facing * 4 + frame)
  }

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', clearKeys)
  scene.events.on(Phaser.Scenes.Events.UPDATE, update)
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    observer.disconnect()
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
    window.removeEventListener('blur', clearKeys)
    scene.load.off(Phaser.Loader.Events.COMPLETE, addSprite)
    scene.events.off(Phaser.Scenes.Events.UPDATE, update)
  })
}
