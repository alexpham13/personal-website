import { useEffect, useLayoutEffect, useRef } from 'react'
import Phaser from 'phaser'
import { drawTitle, HEIGHT, WIDTH } from './art'
import { addTitleCinematic } from './titleCinematic'
import { makeTownScene, type TownBridge } from './town/scene'

export type SceneName = 'title' | 'world'

function makeTitleScene(viewport: HTMLElement) {
  const key = 'title'
  return {
    key,
    create(this: Phaser.Scene) {
      this.scale.resize(WIDTH, HEIGHT)
      this.cameras.main.setSize(WIDTH, HEIGHT)
      if (!this.textures.exists(key)) {
        const landscape = this.textures.createCanvas(key, WIDTH, HEIGHT)
        if (landscape) {
          drawTitle(landscape.context)
          landscape.refresh()
        }
      }
      this.add.image(0, 0, key).setOrigin(0)

      addTitleCinematic(this, viewport)
    },
  }
}

export function GameCanvas({ scene, town }: { scene: SceneName; town: TownBridge }) {
  const host = useRef<HTMLDivElement>(null)
  const game = useRef<Phaser.Game | null>(null)
  const townBridge = useRef(town)

  useLayoutEffect(() => { townBridge.current = town }, [town])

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
      scene: [makeTitleScene(parent), makeTownScene(parent, {
        open: (dialogue) => townBridge.current.open(dialogue),
        dialogueActive: () => townBridge.current.dialogueActive(),
        enabled: () => townBridge.current.enabled(),
      })],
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
