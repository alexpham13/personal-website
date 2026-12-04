export const grassTileSize = 16
export const grassTiles = [
  [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4],
  [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5],
] as const
const grassTileKeys = new Set(grassTiles.map(([col, row]) => `${col},${row}`))
export const backyardReturn = { x: 168, y: 91, facing: 3 as const }
export const encounterDiscoveryKey = 'origins:le-encounter'
const stepLength = 8
const cooldownDistance = 48

export function insideGrass(x: number, y: number) {
  return grassTileKeys.has(`${Math.floor(x / grassTileSize)},${Math.floor(y / grassTileSize)}`)
}

export function grassEncounter(progress: { cooldown: number }, random = Math.random) {
  const threshold = 15 + Math.floor(random() * 26)
  let walked = 0
  let triggered = false
  return (fromX: number, fromY: number, x: number, y: number) => {
    if (triggered) return false
    const movement = Math.abs(x - fromX) + Math.abs(y - fromY)
    const eligible = Math.max(0, movement - progress.cooldown)
    progress.cooldown = Math.max(0, progress.cooldown - movement)
    if (!eligible || !insideGrass(x, y) || !insideGrass(fromX, fromY)) return false
    walked += eligible
    if (walked < threshold * stepLength) return false
    triggered = true
    progress.cooldown = cooldownDistance
    return true
  }
}

export const battleOptions = {
  Fight: { pages: ['LeBron used LeFadeaway!', "It's super effective!", 'You blacked out!'], exits: true },
  Bag: { pages: ['You offered LeBron a basketball.', 'He already has one.'], exits: false },
  Catch: { pages: ['You attempted to catch LeBron...', "you can't catch the goat."], exits: false },
  Run: { pages: ['You escaped safely.', 'LeBron will remember this...'], exits: true },
} as const

export type BattleOption = keyof typeof battleOptions
