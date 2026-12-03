import Phaser from 'phaser'
import type { Landmark } from './runtime'

export function addInteractionMarkers(scene: Phaser.Scene, landmarks: Landmark[], activate: (target: Landmark) => void) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const markers = landmarks.flatMap((target, index) => {
    const spec = target.marker
    if (!spec) return []
    const width = Math.max(24, spec.width ?? 0)
    const icon = scene.add.graphics().setDepth(302)
    if (spec.kind === 'portfolio') {
      icon.fillStyle(0x343125).fillRect(-2, -9, 4, 9)
      icon.fillStyle(0xffda88).fillRect(-1, -8, 2, 4).fillRect(-1, -3, 2, 2)
    } else {
      icon.fillStyle(0x493d3c).fillRect(-2, -6, 4, 8).fillRect(-4, -4, 8, 4)
      icon.fillStyle(0xffedb5).fillRect(-1, -5, 2, 6).fillRect(-3, -3, 6, 2)
    }
    return { target, spec, index, icon, width }
  })
  const highlight = scene.add.graphics().setDepth(301)
  const canvas = scene.game.canvas
  function onPointerUp(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return
    const { left, top, width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const scale = Math.max(width / canvas.width, height / canvas.height)
    const point = scene.cameras.main.getWorldPoint(
      (event.clientX - left - (width - canvas.width * scale) / 2) / scale,
      (event.clientY - top - (height - canvas.height * scale) / 2) / scale,
    )
    const marker = markers.find(({ target, spec, width }) => {
      const top = spec.y - 12
      return Math.abs(point.x - (spec.x ?? target.x)) <= width / 2
        && point.y >= top && point.y <= Math.max(top + 24, target.y + 5)
    })
    if (marker) activate(marker.target)
  }
  canvas.addEventListener('pointerup', onPointerUp)
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => canvas.removeEventListener('pointerup', onPointerUp))

  return (selected: Landmark | undefined, time: number, enabled: boolean) => {
    highlight.clear()
    for (const { target, spec, index, icon, width } of markers) {
      const x = spec.x ?? target.x
      const bob = reducedMotion.matches ? 0 : Math.round(Math.sin(time / 380 + index) * 1.5)
      const active = selected === target
      icon.setVisible(enabled).setPosition(x, spec.y + bob).setAlpha(active || spec.kind === 'portfolio' ? 1 : .72)
      if (active) {
        const y = spec.x === undefined ? target.y : spec.y + 20
        const left = x - Math.round(width / 2)
        highlight.fillStyle(0xffdc96, .8)
          .fillRect(left, y, 5, 1).fillRect(left, y - 3, 1, 4)
          .fillRect(left + width - 5, y, 5, 1).fillRect(left + width - 1, y - 3, 1, 4)
      }
    }
  }
}
