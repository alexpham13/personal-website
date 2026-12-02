import { roomNotes } from '../../portfolioData'
import type { GameplayScene, Landmark, SceneEntry } from '../runtime'

export const ROOM_TILE = 16
export const ROOM_COLS = 20
export const ROOM_ROWS = 15
export const ROOM_WIDTH = ROOM_TILE * ROOM_COLS
export const ROOM_HEIGHT = ROOM_TILE * ROOM_ROWS

export type HouseScene = Extract<GameplayScene, 'house' | 'bedroom'>
type Furniture = { frame: number; x: number; y: number; hit?: [number, number]; floor?: boolean }

const downstairs: Furniture[] = [
  { frame: 14, x: 107, y: 147, floor: true },
  { frame: 14, x: 160, y: 216, floor: true },
  { frame: 12, x: 70, y: 49 },
  { frame: 12, x: 189, y: 49 },
  { frame: 1, x: 70, y: 80, hit: [26, 14] },
  { frame: 2, x: 129, y: 74, hit: [25, 13] },
  { frame: 4, x: 193, y: 87, hit: [41, 15] },
  { frame: 5, x: 250, y: 83, hit: [30, 31] },
  { frame: 0, x: 104, y: 123, hit: [35, 14] },
  { frame: 3, x: 50, y: 112, hit: [10, 8] },
  { frame: 3, x: 264, y: 170, hit: [12, 10] },
  { frame: 13, x: 218, y: 173, hit: [18, 12] },
  { frame: 11, x: 181, y: 152, hit: [16, 9] },
]
const upstairs: Furniture[] = [
  { frame: 15, x: 105, y: 154, floor: true },
  { frame: 15, x: 186, y: 130, floor: true },
  { frame: 12, x: 83, y: 50 },
  { frame: 10, x: 189, y: 49 },
  { frame: 7, x: 81, y: 116, hit: [34, 35] },
  { frame: 13, x: 125, y: 89, hit: [18, 14] },
  { frame: 8, x: 185, y: 94, hit: [46, 15] },
  { frame: 6, x: 250, y: 83, hit: [30, 28] },
  { frame: 9, x: 111, y: 157, hit: [8, 5] },
  { frame: 3, x: 263, y: 156, hit: [13, 11] },
  { frame: 2, x: 217, y: 206, hit: [23, 12] },
]

const downstairsActions: Landmark[] = [
  { x: 129, y: 76, action: { kind: 'section', section: 'about' } },
  { x: 181, y: 154, action: { kind: 'section', section: 'about' } },
  { x: 193, y: 87, action: { kind: 'section', section: 'education' } },
  { x: 250, y: 85, prompt: 'Go upstairs', action: { kind: 'travel', scene: 'bedroom', entry: 'stairs' } },
  { x: 160, y: 224, prompt: 'Exit to Origins Town', action: { kind: 'travel', scene: 'world', entry: 'house-door' } },
]
const upstairsActions: Landmark[] = [
  { x: 185, y: 96, action: { kind: 'dialogue', message: roomNotes.games } },
  { x: 112, y: 155, action: { kind: 'dialogue', message: roomNotes.basketball } },
  { x: 160, y: 60, action: { kind: 'dialogue', message: roomNotes.anime } },
  { x: 250, y: 85, prompt: 'Go downstairs', action: { kind: 'travel', scene: 'house', entry: 'stairs' } },
]

export function makeRoom(floor: HouseScene, entry: SceneEntry) {
  const up = floor === 'bedroom'
  const props = up ? upstairs : downstairs
  const tiles: number[][] = []
  const collision: number[][] = []
  for (let y = 0; y < ROOM_ROWS; y++) {
    tiles[y] = []
    collision[y] = []
    for (let x = 0; x < ROOM_COLS; x++) {
      const door = !up && y === 14 && (x === 9 || x === 10)
      const solid = !door && (x < 2 || x > 17 || y < 3 || y > 13)
      const inside = x > 0 && x < ROOM_COLS - 1
      tiles[y][x] = door ? 11 : !inside ? 9 : x === 1 && y > 0 && y < 14 ? 6
        : x === 18 && y > 0 && y < 14 ? 7
        : y === 0 ? 10 : y === 1 ? 4 : y === 2 ? 5 : y === 14 ? 8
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
    tiles, collision, props, landmarks: up ? upstairsActions : downstairsActions,
    spawn: entry === 'stairs' ? { x: 250, y: 102, facing: 0 as const } : { x: 160, y: 201, facing: 3 as const },
  }
}
