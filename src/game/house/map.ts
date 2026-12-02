import { houseDialogues } from '../dialogues'
import type { GameplayScene, Landmark, SceneEntry } from '../runtime'

export const ROOM_TILE = 16
export const ROOM_COLS = 16
export const ROOM_ROWS = 12
export const ROOM_WIDTH = ROOM_TILE * ROOM_COLS
export const ROOM_HEIGHT = ROOM_TILE * ROOM_ROWS

export type HouseScene = Extract<GameplayScene, 'house' | 'bedroom'>
type Furniture = { frame: number; x: number; y: number; hit?: [number, number]; floor?: boolean }

const stairs = { x: 208, y: 75 }
const entrance = { x: ROOM_WIDTH / 2, y: ROOM_HEIGHT - ROOM_TILE }
const television = { x: 54, y: 77 }
const bookcase = { x: 100, y: 71 }
const workDesk = { x: 151, y: 75 }
const readingStand = { x: 164, y: 127 }
const gamingDesk = { x: 148, y: 82 }
const basketball = { x: 95, y: 137 }
const prints = { x: 143, y: 49 }

const downstairs: Furniture[] = [
  { frame: 14, x: 71, y: 134, floor: true },
  { frame: 14, x: entrance.x, y: 172, floor: true },
  { frame: 12, x: 54, y: 49 },
  { frame: 12, x: 151, y: 49 },
  { frame: 1, ...television, hit: [24, 12] },
  { frame: 2, ...bookcase, hit: [23, 12] },
  { frame: 4, ...workDesk, hit: [38, 12] },
  { frame: 5, ...stairs, hit: [30, 26] },
  { frame: 0, x: 72, y: 110, hit: [36, 12] },
  { frame: 3, x: 44, y: 147, hit: [10, 8] },
  { frame: 3, x: 213, y: 116, hit: [10, 8] },
  { frame: 13, x: 211, y: 156, hit: [18, 10] },
  { frame: 11, ...readingStand, hit: [14, 8] },
]

const upstairs: Furniture[] = [
  { frame: 15, x: 81, y: 146, floor: true },
  { frame: 15, x: 150, y: 120, floor: true },
  { frame: 12, x: 63, y: 49 },
  { frame: 10, ...prints },
  { frame: 7, x: 60, y: 107, hit: [32, 30] },
  { frame: 13, x: 97, y: 79, hit: [16, 11] },
  { frame: 8, ...gamingDesk, hit: [44, 14] },
  { frame: 6, ...stairs, hit: [30, 26] },
  { frame: 9, ...basketball, hit: [8, 5] },
  { frame: 3, x: 48, y: 152, hit: [10, 8] },
  { frame: 2, x: 198, y: 155, hit: [23, 11] },
]

const downstairsActions: Landmark[] = [
  { ...television, prompt: 'Watch TV', marker: { kind: 'optional', y: 51 }, action: { kind: 'dialogue', message: houseDialogues.tv } },
  { ...bookcase, prompt: 'Browse books', marker: { kind: 'portfolio', y: 38, width: 22 }, action: { kind: 'dialogue', message: houseDialogues.books } },
  { ...readingStand, prompt: 'Read note', marker: { kind: 'portfolio', y: 100 }, action: { kind: 'dialogue', message: houseDialogues.note } },
  { ...workDesk, prompt: 'Read study notes', marker: { kind: 'portfolio', y: 47, width: 32 }, action: { kind: 'dialogue', message: houseDialogues.desk } },
  { ...stairs, prompt: 'Go upstairs', action: { kind: 'travel', scene: 'bedroom', entry: 'stairs' } },
  { ...entrance, prompt: 'Exit to Origins Town', action: { kind: 'travel', scene: 'world', entry: 'house-door' } },
]

const upstairsActions: Landmark[] = [
  { ...gamingDesk, prompt: 'Use computer', marker: { kind: 'optional', y: 48, width: 40 }, action: { kind: 'dialogue', message: houseDialogues.games } },
  { ...basketball, prompt: 'Inspect basketball', marker: { kind: 'optional', y: 126 }, action: { kind: 'dialogue', message: houseDialogues.basketball } },
  { x: prints.x + 35, y: prints.y + 10, prompt: 'Inspect prints', marker: { kind: 'optional', x: prints.x, y: 28, width: 24 }, action: { kind: 'dialogue', message: houseDialogues.anime } },
  { ...stairs, prompt: 'Go downstairs', action: { kind: 'travel', scene: 'house', entry: 'stairs' } },
]

export function makeRoom(floor: HouseScene, entry: SceneEntry) {
  const up = floor === 'bedroom'
  const props = up ? upstairs : downstairs
  const tiles: number[][] = []
  const collision: number[][] = []
  const lastRow = ROOM_ROWS - 1
  const eastWall = ROOM_COLS - 2
  const doorColumn = ROOM_COLS / 2
  for (let y = 0; y < ROOM_ROWS; y++) {
    tiles[y] = []
    collision[y] = []
    for (let x = 0; x < ROOM_COLS; x++) {
      const door = !up && y === lastRow && (x === doorColumn - 1 || x === doorColumn)
      const solid = !door && (x < 2 || x >= eastWall || y < 3 || y === lastRow)
      const inside = x > 0 && x < ROOM_COLS - 1
      tiles[y][x] = door ? 11 : !inside ? 9 : x === 1 && y > 0 && y < lastRow ? 6
        : x === eastWall && y > 0 && y < lastRow ? 7
        : y === 0 ? 10 : y === 1 ? 4 : y === 2 ? 5 : y === lastRow ? 8
        : (x * 31 + y * 17 + x * y) % 4
      collision[y][x] = solid ? 9 : -1
    }
  }
  for (const prop of props) {
    if (!prop.hit) continue
    const [width, height] = prop.hit
    for (let y = Math.floor((prop.y - height) / ROOM_TILE); y <= Math.floor((prop.y - 4) / ROOM_TILE); y++) {
      for (let x = Math.floor((prop.x - width / 2) / ROOM_TILE); x <= Math.floor((prop.x + width / 2 - 1) / ROOM_TILE); x++) {
        collision[y][x] = 9
      }
    }
  }

  return {
    tiles, collision, props,
    notes: up ? [] : [
      { x: readingStand.x, y: readingStand.y - 11, depth: readingStand.y },
      { x: workDesk.x + 10, y: workDesk.y - 14, depth: workDesk.y },
    ],
    landmarks: up ? upstairsActions : downstairsActions,
    spawn: entry === 'stairs' ? { x: stairs.x, y: stairs.y + 20, facing: 0 as const }
      : { x: entrance.x, y: entrance.y - 22, facing: 3 as const },
  }
}
