export const UNIVERSITY_COLS = 12
export const UNIVERSITY_ROWS = 10
export const UNIVERSITY_TILE = 16
export const UNIVERSITY_WIDTH = UNIVERSITY_COLS * UNIVERSITY_TILE
export const UNIVERSITY_HEIGHT = UNIVERSITY_ROWS * UNIVERSITY_TILE
export const UNIVERSITY_EXIT = { x: 96, y: 144 }
export const UNIVERSITY_SPAWN = { x: 96, y: 125, facing: 3 as const }

export const stations = [
  { id: 'coursework', x: 96, y: 28, markerX: 96, marker: 4, width: 64, prompt: 'Read chalkboard' },
  { id: 'education', x: 96, y: 58, markerX: 115, marker: 39, width: 40, prompt: 'Inspect professor’s desk' },
  { id: 'learning', x: 36, y: 54, markerX: 50, marker: 24, width: 32, prompt: 'Browse bookshelf' },
  { id: 'skills', x: 158, y: 97, markerX: 158, marker: 63, width: 32, prompt: 'Use computer' },
] as const

export const studentDesks = [86, 117].flatMap(y => [68, 116].map(x => ({ x, y })))

export function universityCollision() {
  return Array.from({ length: UNIVERSITY_ROWS }, (_, row) => Array.from({ length: UNIVERSITY_COLS }, (_, col) => {
    const wall = col === 0 || col === 11 || row < 2 || (row === 9 && col !== 5 && col !== 6)
    return wall ? 9 : -1
  }))
}

// Match the visible footprints, leaving the front of each desk and the main aisle open.
const furniture = [
  ...stations.filter(station => station.id !== 'coursework').map(({ x, y, width }) =>
    ({ left: x - width / 2, right: x + width / 2, top: y - 10, bottom: y })),
  ...studentDesks.map(({ x, y }) => ({ left: x - 11, right: x + 11, top: y - 17, bottom: y })),
]

export function classroomOccupied(x: number, y: number) {
  return furniture.some(({ left, right, top, bottom }) =>
    x + 5 > left && x - 5 < right && y > top && y - 5 < bottom)
}
