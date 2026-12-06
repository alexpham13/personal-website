import type { LabProjectId } from '../../portfolio/portfolioData'

export const LAB_TILE = 16
export const LAB_COLS = 14
export const LAB_ROWS = 11
export const LAB_WIDTH = LAB_COLS * LAB_TILE
export const LAB_HEIGHT = LAB_ROWS * LAB_TILE
export const LAB_EXIT = { x: LAB_WIDTH / 2, y: LAB_HEIGHT - LAB_TILE }

export const workstations: readonly { id: LabProjectId; x: number; y: number; width: number }[] = [
  { id: 'mixer', x: 49, y: 64, width: 38 },
  { id: 'clipboard', x: 112, y: 64, width: 38 },
  { id: 'mnist', x: 175, y: 64, width: 38 },
  { id: 'mathlens', x: 42, y: 113, width: 38 },
  { id: 'interntrack', x: 112, y: 113, width: 48 },
  { id: 'agar', x: 190, y: 113, width: 28 },
]

export function labCollision() {
  return Array.from({ length: LAB_ROWS }, (_, row) => Array.from({ length: LAB_COLS }, (_, col) => {
    const doorway = row === 10 && (col === 6 || col === 7)
    const solid = col === 0 || col === 13 || row < 2 || row === 2 && col === 12 || row === 10 && !doorway
    const station = workstations.some(({ x, y, width }) => row === Math.floor((y - 2) / LAB_TILE)
      && col >= Math.floor((x - width / 2) / LAB_TILE)
      && col <= Math.floor((x + width / 2 - 1) / LAB_TILE))
    return solid || station ? 9 : -1
  }))
}
