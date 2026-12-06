import { useEffect, useLayoutEffect, useRef } from 'react'
import Phaser from 'phaser'
import { drawTitle, HEIGHT, WIDTH } from './title/art'
import { addTitleCinematic } from './title/cinematic'
import { makeEncounterScene } from './encounter/scene'
import { makeTownScene } from './town/scene'
import { makePostOfficeScene } from './postOffice/scene'
import { makeUniversityScene } from './university/scene'
import { makeOfficeScene } from './office/scene'
import { makeLabScene } from './lab/scene'
import { makeHouseScene } from './house/scene'
import type { GameBridge, SceneName } from './runtime'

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

export function GameCanvas({ scene, bridge, paused }: { scene: SceneName; bridge: GameBridge; paused: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const game = useRef<Phaser.Game | null>(null)
  const currentBridge = useRef(bridge)
  const initialScene = useRef(scene)

  useLayoutEffect(() => { currentBridge.current = bridge }, [bridge])

  useEffect(() => {
    if (!host.current) return
    const parent = host.current
    const callbacks: GameBridge = {
      interact: (action) => currentBridge.current.interact(action),
      progress: () => currentBridge.current.progress(),
      prompt: (label) => currentBridge.current.prompt(label),
      enabled: () => currentBridge.current.enabled(),
      entry: () => currentBridge.current.entry(),
      touch: () => currentBridge.current.touch(),
    }
    const scenes = [
      makeTitleScene(parent),
      makeTownScene(parent, callbacks),
      makeHouseScene('house', parent, callbacks),
      makeHouseScene('bedroom', parent, callbacks),
      makeLabScene(parent, callbacks),
      makeOfficeScene(parent, callbacks),
      makeUniversityScene(parent, callbacks),
      makePostOfficeScene(parent, callbacks),
      makeEncounterScene(),
    ]
    const first = scenes.findIndex((item) => item.key === initialScene.current)
    if (first > 0) scenes.unshift(scenes.splice(first, 1)[0])
    const instance = new Phaser.Game({
      type: Phaser.CANVAS,
      parent,
      width: WIDTH,
      height: HEIGHT,
      pixelArt: true,
      input: { keyboard: false, mouse: false, touch: false, gamepad: false },
      audio: { noAudio: true },
      scene: scenes,
    })
    game.current = instance

    return () => {
      instance.destroy(true)
      game.current = null
    }
  }, [])

  useEffect(() => {
    if (paused) game.current?.pause()
    else game.current?.resume()
  }, [paused])

  useEffect(() => {
    const manager = game.current?.scene
    if (!manager?.isBooted || manager.isActive(scene)) return
    for (const active of manager.getScenes(true)) manager.stop(active.sys.settings.key)
    manager.start(scene)
  }, [scene])

  return <div ref={host} className="landscape" aria-hidden="true" />
}
