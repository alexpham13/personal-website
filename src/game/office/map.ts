export const OFFICE_TILE = 16
export const OFFICE_COLS = 12
export const OFFICE_ROWS = 10
export const OFFICE_WIDTH = OFFICE_COLS * OFFICE_TILE
export const OFFICE_HEIGHT = OFFICE_ROWS * OFFICE_TILE
export const OFFICE_EXIT = { x: 96, y: 144 }
export const OFFICE_SPAWN = { x: 96, y: 125, facing: 3 as const }

export const stations = [
  { id: 'it', x: 46, y: 65, width: 44, marker: 32, labelY: 7, labels: ['IT SUPPORT'], prompt: 'Inspect repair desk' },
  { id: 'racing', x: 145, y: 65, width: 44, marker: 32, labelY: 7, labels: ['RACING ANALYTICS'], prompt: 'Inspect analytics desk' },
  { id: 'resume', x: 150, y: 115, width: 32, marker: 83, labelY: 118, labels: ['RESUME'], prompt: 'Open résumé folder' },
] as const

export function officeCollision() {
  return Array.from({ length: OFFICE_ROWS }, (_, row) => Array.from({ length: OFFICE_COLS }, (_, col) => {
    const doorway = row === 9 && (col === 5 || col === 6)
    const wall = col === 0 || col === 11 || row < 2 || row === 9 && !doorway
    const desk = row === 3 && (col >= 1 && col <= 4 || col >= 7 && col <= 10)
    const reception = row === 6 && col >= 1 && col <= 3
    const filing = row === 6 && (col >= 8 && col <= 10)
    return wall || desk || reception || filing ? 9 : -1
  }))
}
