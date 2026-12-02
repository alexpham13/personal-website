import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { drawTitle, drawWorld, HEIGHT, WIDTH } from './art'
import { addTitleCinematic } from './titleCinematic'
import { addPlayer } from './player'

export type SceneName = 'title' | 'world'

function makeScene(key: SceneName, draw: typeof drawTitle, viewport: HTMLElement) {
  return {
    key,
    create(this: Phaser.Scene) {
      if (!this.textures.exists(key)) {
        const landscape = this.textures.createCanvas(key, WIDTH, HEIGHT)
        if (landscape) {
          draw(landscape.context)
          landscape.refresh()
        }
      }
      this.add.image(0, 0, key).setOrigin(0)

      if (key === 'title') addTitleCinematic(this, viewport)
      else addPlayer(this, viewport)
    },
  }
}

export function GameCanvas({ scene }: { scene: SceneName }) {
  const host = useRef<HTMLDivElement>(null)
  const game = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    if (!host.current) return
    const parent = host.current
    const instance = new Phaser.Game({
      type: Phaser.CANVAS,
      parent,
      width: WIDTH,
      height: HEIGHT,
      pixelArt: true,
      input: { keyboard: false, mouse: false, touch: false, gamepad: false },
      audio: { noAudio: true },
      scene: [makeScene('title', drawTitle, parent), makeScene('world', drawWorld, parent)],
    })
    game.current = instance

    return () => {
      instance.destroy(true)
      game.current = null
    }
  }, [])

  useEffect(() => {
    const manager = game.current?.scene
    if (!manager?.isBooted || manager.isActive(scene)) return
    manager.stop(scene === 'title' ? 'world' : 'title')
    manager.start(scene)
  }, [scene])

  return <div ref={host} className="landscape" aria-hidden="true" />
}
