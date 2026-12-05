import Phaser from 'phaser'

export function fitRoomCamera(
  scene: Phaser.Scene,
  viewport: HTMLElement,
  room: { width: number; height: number; background: string; viewHeight?: number },
  track?: () => void,
) {
  const camera = scene.cameras.main
  const viewHeight = room.viewHeight ?? 224
  camera.setBackgroundColor(room.background)
  camera.roundPixels = true

  function resize() {
    if (!viewport.clientWidth || !viewport.clientHeight) return
    const aspect = viewport.clientWidth / viewport.clientHeight
    const width = Math.max(room.width + 8, Math.round(viewHeight * aspect / 2) * 2)
    const height = Math.max(viewHeight, Math.round(width / aspect / 2) * 2)
    scene.scale.resize(width, height)
    camera.setSize(width, height)
    camera.setScroll(Math.round((room.width - width) / 2), Math.round((room.height - height) / 2))
    track?.()
  }

  resize()
  if (track) scene.events.on(Phaser.Scenes.Events.POST_UPDATE, track)
  const observer = new ResizeObserver(resize)
  observer.observe(viewport)
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    observer.disconnect()
    if (track) scene.events.off(Phaser.Scenes.Events.POST_UPDATE, track)
  })
}
