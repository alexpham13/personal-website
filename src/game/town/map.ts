import { civicDialogue } from '../dialogues'
import type { Landmark } from '../runtime'

export const TILE = 16
export const COLUMNS = 36
export const ROWS = 30
export const TOWN_WIDTH = COLUMNS * TILE
export const TOWN_HEIGHT = ROWS * TILE
export const SPAWN = { x: 288, y: 438 }

export type Prop = { frame: number; x: number; y: number; solid?: readonly [number, number]; label?: string }

export const LAB_DOOR = { x: 288, y: 94 }

export const OFFICE_DOOR = { x: 456, y: 134 }

export const UNIVERSITY_DOOR = { x: 120, y: 239 }

export const POST_DOOR = { x: 120, y: 410 }

const locations = [
  [0, 120, 134, 'My House', 'This is Alex’s home. Get to know him and the hobbies he enjoys outside of software.'],
  [1, LAB_DOOR.x, LAB_DOOR.y, 'Developer Lab', 'This is where Alex’s software projects will be on display.'],
  [2, OFFICE_DOOR.x, OFFICE_DOOR.y, 'Office', 'This stop will be home to Alex’s work experience.'],
  [3, UNIVERSITY_DOOR.x, UNIVERSITY_DOOR.y, 'University', 'Come here to learn about Alex’s education and technical skills.'],
  [4, POST_DOOR.x, POST_DOOR.y, 'Post Office', 'Find Alex’s email, GitHub, and LinkedIn in the Contact menu.'],
  [5, 456, 278, 'Achievement Hall', 'This hall will showcase Alex’s accomplishments.'],
] as const

const props: Prop[] = locations.map(([frame, x, y]) => ({
  frame, x, y, solid: [frame === 1 || frame === 3 ? 62 : 49, 22],
}))
const landmarks: Landmark[] = locations.map(([frame, x, y, title, text]) => ({
  x, y: y - 4,
  prompt: frame === 0 ? 'Enter My House' : frame === 1 ? 'Enter Developer Lab' : frame === 2 ? 'Enter the Office' : frame === 3 ? 'Enter University' : frame === 4 ? 'Enter Post Office' : undefined,
  action: frame === 0
    ? { kind: 'travel', scene: 'house', entry: 'default' }
    : frame === 1 ? { kind: 'travel', scene: 'lab', entry: 'default' }
    : frame === 2 ? { kind: 'travel', scene: 'office', entry: 'default' }
    : frame === 3 ? { kind: 'travel', scene: 'university', entry: 'default' }
    : frame === 4 ? { kind: 'travel', scene: 'post-office', entry: 'default' }
    : { kind: 'dialogue', message: { title, text } },
}))

function place(frame: number, x: number, y: number, solid?: readonly [number, number]) {
  props.push({ frame, x, y, solid })
}

function sign(x: number, y: number, title: string, text: string) {
  props.push({ frame: 12, x, y, solid: [9, 7], label: title })
  landmarks.push({ x, y: y - 5, action: { kind: 'dialogue', message: { title, text } } })
}

sign(259, 459, 'Origins Town', 'Welcome to Origins Town! Follow the road north to Fountain Square, then take the paths to explore.')
sign(320, 301, 'Fountain Square', 'The Developer Lab is north. University is west, Achievement Hall is east, and the Post Office is southwest.')
sign(154, 143, 'My House', 'Alex’s home and hobbies.')
sign(320, 143, 'Developer Lab', 'Software projects.')
sign(488, 143, 'Office', 'Work experience.')
sign(152, 287, 'University', 'Education and technical skills.')
sign(166, 398, 'Post Office', 'Contact information.')
sign(489, 287, 'Achievement Hall', 'Accomplishments.')
sign(389, 324, 'Willow Pond', 'A quiet spot by the water. Please stay on the bank.')

place(8, 288, 271, [43, 22])
const civic = { x: 173, y: 129 }
place(9, civic.x, civic.y, [23, 16])
landmarks.push({
  ...civic,
  prompt: 'Inspect Civic',
  marker: { kind: 'optional', y: civic.y - 19, width: 25 },
  action: { kind: 'dialogue', message: civicDialogue },
})
for (const [x, y] of [[246, 265], [331, 265], [419, 430]]) place(10, x, y, [18, 7])
for (const [x,y] of [[241, 303], [347, 330], [260, 397], [315, 422], [66, 164], [521, 306],
  [205, 152], [372, 151], [205, 310], [391, 426]]) place(11, x, y, [6, 6])
for (const [x, y] of [[78, 108], [160, 109], [200, 202], [376, 202], [512, 109],
  [192, 368], [424, 489], [488, 490]]) place(13, x, y, [26, 8])
for (const [x, y] of [[192, 244], [380, 249], [82, 217], [497, 219], [83, 349], [191, 350],
  [185, 80], [382, 88], [208, 499], [361, 480], [527, 442]]) place(6, x, y, [13, 9])
for (const [x,y] of [[211, 236], [363, 239], [69, 217], [510, 219], [515, 471]]) place(7, x, y, [10, 9])

// Stagger the forest edge while leaving a clear southern gate.
for (let x = 18, i = 0; x < TOWN_WIDTH; x += 24 + (i * 11) % 14, i++) {
  place(i % 3 ? 6 : 7, x, 41 + (i * 7) % 15, [16, 12])
  if (x < 239 || x > 333) {
    // Recess the forest along the Post Office frontage so its canopy stays off the path.
    const southEdge = x >= 75 && x < 239 ? 514 : x >= 369 && x <= 510 ? 506 : 477
    place(i % 4 ? 6 : 7, x, southEdge - (i * 7) % 13, [17, 12])
  }
}
for (let y = 66, i = 0; y < 480; y += 25 + (i * 17) % 12, i++) {
  place(i % 3 ? 7 : 6, 20 + (i * 13) % 16, y, [16, 12])
  place(i % 2 ? 6 : 7, 553 - (i * 11) % 18, y + (i * 5) % 13, [16, 12])
}
for (const [index, [x, y]] of [[74, 121], [162, 112], [198, 126], [226, 244], [354, 247], [228, 281], [344, 284],
  [99, 335], [147, 334], [73, 388], [157, 398], [425, 415], [453, 414], [475, 413], [422, 436], [477, 436],
  [475, 248], [414, 263], [272, 388], [305, 390], [233, 451], [334, 454], [209, 94], [369, 105]].entries()) {
  place([14, 15, 17][index % 3], x, y)
}
for (const [x, y] of [[205, 377], [503, 442], [75, 475]]) place(16, x, y, [13, 8])
for (const [x, y] of [[63, 117], [169, 97], [349, 120], [503, 122], [200, 224], [365, 225],
  [76, 303], [166, 333], [411, 319], [505, 319], [72, 395], [185, 391], [204, 463], [349, 466]]) place(20, x, y)
for (const [x, y] of [[58, 108], [492, 109], [169, 368], [393, 468]]) {
  place(13, x, y, [26, 8])
}
for (const [index, [x, y]] of [[67, 129], [167, 120], [351, 132], [498, 133], [223, 294], [230, 300],
  [349, 299], [356, 294], [98, 338], [106, 343], [149, 341], [480, 318], [472, 323], [419, 422],
  [452, 425], [470, 419], [79, 413], [72, 421], [226, 441], [339, 442]].entries()) {
  place([15, 14, 17][index % 3], x, y)
}

for (const [x, y] of [[515, 408], [383, 451]]) place(16, x, y, [10, 6])
for (const [x, y] of [[513, 389], [350, 67], [67, 211]]) place(20, x, y)
for (const [x, y] of [[396, 396], [476, 409], [471, 444], [510, 378], [166, 233]]) place(15, x, y)

const terraces = [
  { left: 14, right: 21, top: 3, bottom: 7, stairs: 17 },
  { left: 4, right: 10, top: 12, bottom: 16, stairs: 7 },
]

function terraceTile(x: number, y: number) {
  const rise = terraces.find((area) => x >= area.left && x <= area.right && y >= area.top && y <= area.bottom)
  if (!rise) return -1
  if (y === rise.bottom) return x === rise.stairs || x === rise.stairs + 1 ? 46 : 45
  if (x === rise.left) return 47
  if (x === rise.right) return 48
  if (y === rise.top) return 49
  return 44
}

// Set the east-bank tree behind the verge, clear of the pond loop.
place(6, 536, 356, [13, 9])
const pondRows: Record<number, readonly [number, number]> = {
  20: [25, 27],
  21: [24, 28],
  22: [24, 28],
  23: [24, 28],
  24: [25, 27],
}

function isPond(x: number, y: number) {
  const bank = pondRows[y]
  return Boolean(bank && x >= bank[0] && x <= bank[1])
}

const neighbors = [[0, -1], [1, 0], [0, 1], [-1, 0]]

function edgeMask(x: number, y: number, outside: (x: number, y: number) => boolean) {
  return neighbors.reduce((mask, [dx, dy], i) => mask | (outside(x + dx, y + dy) ? 1 << i : 0), 0)
}

function surface(x: number, y: number) {
  const between = (value: number, min: number, max: number) => value >= min && value <= max
  if (between(x, 15, 20) && between(y, 14, 19)
    || (x === 14 || x === 21) && between(y, 15, 18)
    || between(x, 24, 30) && between(y, 24, 27)) return 2
  if (between(x, 17, 18) && between(y, 8, 29)
    || between(y, 8, 9) && between(x, 5, 30)
    || between(y, 17, 18) && between(x, 6, 29)
    || between(y, 25, 26) && between(x, 6, 25)
    || y === 27 && between(x, 6, 17)
    || between(x, 6, 7) && between(y, 9, 25)
    || between(x, 28, 29) && between(y, 9, 18)
    || between(x, 21, 23) && between(y, 17, 19)
    || y === 19 && between(x, 24, 30)
    || between(x, 22, 23) && between(y, 20, 25)
    || between(x, 29, 30) && between(y, 20, 25)
    || between(x, 10, 11) && y === 10
    || between(x, 17, 19) && y === 24) return 1
  return 0
}

export function makeTownData() {
  const terrain: number[][] = []
  const decoration: number[][] = []
  const collision: number[][] = []
  const foreground: number[][] = []
  const flowers: { x: number; y: number }[] = []
  const grassTufts: { x: number; y: number; frame: number }[] = []
  const ripples: { x: number; y: number }[] = []
  for (let y = 0; y < ROWS; y++) {
    terrain[y] = []
    decoration[y] = []
    collision[y] = []
    foreground[y] = []
    for (let x = 0; x < COLUMNS; x++) {
      const type = surface(x, y)
      const rise = terraceTile(x, y)
      const pond = isPond(x, y)
      const variation = (x * 31 + y * 51 + x * y * 7) % 17
      const outer = x < 2 || x >= COLUMNS - 2 || y < 3 || (y >= ROWS - 2 && (x < 16 || x > 19))
      terrain[y][x] = pond ? 50 + edgeMask(x, y, (nx, ny) => !isPond(nx, ny))
        : rise >= 0 ? rise
        : type ? (type === 1 ? 4 : 20) + edgeMask(x, y, (nx, ny) => surface(nx, ny) === 0)
        : outer ? 36 : variation % 4
      const meadow = !type && !outer && !pond && (rise < 0 || rise === 44)
      const garden = meadow && (variation === 4
        || (x * 3 + y * 2) % 13 < 3 && (x + y * 5) % 17 === 0)
      const grass = meadow && (variation >= 12 || x > 20 && x < 24 && y > 21 && y < 25)
      decoration[y][x] = garden ? 38 : grass ? 41 + variation % 3 : -1
      if (garden) flowers.push({ x, y })
      if (grass) grassTufts.push({ x, y, frame: 41 + variation % 3 })
      if (pond && (x + y * 2) % 3 !== 0) ripples.push({ x: x * TILE + 5, y: y * TILE + 8 })
      collision[y][x] = outer || pond || rise === 45 || rise >= 47 ? 37 : -1
      foreground[y][x] = !type && y === ROWS - 2 && x % 2 === 0 ? 38 : -1
    }
  }

  for (const prop of props) {
    if (!prop.solid) continue
    const [width, height] = prop.solid
    const left = Math.floor((prop.x - width / 2) / TILE)
    const right = Math.floor((prop.x + width / 2 - 1) / TILE)
    const top = Math.floor((prop.y - height) / TILE)
    const bottom = Math.floor((prop.y - 5) / TILE)
    for (let y = top; y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        if (collision[y]?.[x] !== undefined) collision[y][x] = 37
      }
    }
  }

  return { terrain, decoration, collision, foreground, flowers, grassTufts, ripples, props, landmarks }
}
