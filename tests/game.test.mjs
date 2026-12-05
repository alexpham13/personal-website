import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import { backyardReturn, battleOptions, grassEncounter, grassTiles, insideGrass } from '../src/game/encounter/mechanics.ts'

// Resolve extensionless TypeScript imports the same way as the application bundler.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === '../dialogues' && context.parentURL?.endsWith('/game/town/map.ts')) {
      return next('../dialogues.ts', context)
    }
    return next(specifier, context)
  },
})
const { makeTownData, SPAWN, TILE } = await import('../src/game/town/map.ts')
hooks.deregister()

test('all five doors and the backyard return point are reachable from town spawn', () => {
  const { collision, landmarks } = makeTownData()
  const passable = (x, y) => [[-5, -5], [5, -5], [-5, 0], [5, 0]].every(([dx, dy]) =>
    collision[Math.floor((y + dy) / TILE)]?.[Math.floor((x + dx) / TILE)] === -1)
  const queue = [[SPAWN.x, SPAWN.y]]
  const seen = new Set([queue[0].join(',')])
  for (const [x, y] of queue) {
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const nx = x + dx
      const ny = y + dy
      const key = [nx, ny].join(',')
      if (seen.has(key) || !passable(nx, ny)) continue
      seen.add(key)
      queue.push([nx, ny])
    }
  }
  const doors = landmarks.filter(({ action }) => action.kind === 'travel')
  assert.deepEqual(doors.map(({ action }) => action.scene), ['house', 'lab', 'office', 'university', 'post-office'])
  for (const door of doors) {
    assert.ok(queue.some(([x, y]) => Math.abs(x - door.x) < 9 && y > door.y
      && Math.hypot(x - door.x, y - door.y) < 27), door.prompt)
  }
  assert.ok(seen.has([backyardReturn.x, backyardReturn.y].join(',')))
  assert.ok(!insideGrass(backyardReturn.x, backyardReturn.y))
})

test('grass encounters require movement, respect the 15–40 step range, and can repeat', () => {
  function step(check, i, col = 6, row = 4) {
    const x = col * 16 + 4
    const y = row * 16 + 8
    return i % 2 ? check(x + 8, y, x, y) : check(x, y, x + 8, y)
  }
  for (const [roll, steps] of [[0, 15], [.99999, 40]]) {
    const progress = { cooldown: 0 }
    const check = grassEncounter(progress, () => roll)
    for (let i = 0; i < 50; i++) {
      assert.equal(check(106, 72, 106, 72), false)
      assert.equal(check(200, 114, 208, 114), false)
    }
    for (let i = 0; i < steps; i++) assert.equal(step(check, i), i === steps - 1)
    assert.equal(step(check, steps), false)
    const replay = grassEncounter(progress, () => 0)
    for (let i = 0; i < 21; i++) assert.equal(step(replay, i), i === 20)
  }
  for (const [col, row] of grassTiles) {
    const check = grassEncounter({ cooldown: 0 }, () => 0)
    for (let i = 0; i < 15; i++) assert.equal(step(check, i, col, row), i === 14)
  }
  assert.deepEqual(Object.keys(battleOptions).filter(key => battleOptions[key].exits), ['Fight', 'Run'])
})

test('résumé is bundled as a PDF with its public filename', () => {
  const pdf = readFileSync(new URL('../public/assets/Alex-Pham-Resume.pdf', import.meta.url))
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-')
})
