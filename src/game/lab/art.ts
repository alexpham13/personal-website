import type { LabProjectId } from '../../portfolioData'

function painter(context: CanvasRenderingContext2D) {
  return (color: string, x: number, y: number, width: number, height: number) => {
    context.fillStyle = color
    context.fillRect(x, y, width, height)
  }
}

const ink = '#25374b'
const navy = '#304e73'
const blue = '#547da0'
const glass = '#79b0cb'
const ice = '#b9e1df'
const white = '#e2e5db'
const steel = '#93a9b2'
const mint = '#82debb'
const gold = '#f2cd83'

export function drawLabExterior(context: CanvasRenderingContext2D, phase: number) {
  const box = painter(context)
  box(ink, 8, 34, 64, 44)
  box('#a3afb6', 10, 41, 60, 35)
  box(white, 11, 48, 58, 22)
  box('#cad3d2', 11, 49, 58, 3)
  box('#808fa0', 11, 70, 58, 3)
  box('#aab9bd', 9, 74, 62, 3)

  // Stepped fascia, roof seams and overhanging eaves.
  box(ink, 7, 27, 66, 22)
  box(navy, 10, 25, 60, 21)
  box(blue, 14, 26, 52, 2)
  box('#456489', 10, 40, 60, 4)
  box('#1e304d', 6, 45, 68, 4)
  for (const x of [18, 31, 48, 61]) box('#293f60', x, 29, 1, 10)
  box('#202f48', 17, 34, 11, 6)
  for (const x of [18, 21, 24]) box(steel, x, 35, 2, 3)

  for (const x of [13, 49]) {
    box(ink, x, 54, 18, 13)
    box(glass, x + 1, 55, 16, 10)
    box(ice, x + 2, 56, 8, 2)
    box(blue, x + 1, 63, 16, 2)
    box(navy, x + 8, 55, 1, 10)
    box('#eff0e3', x - 1, 67, 20, 2)
  }
  box(ink, 32, 55, 16, 21)
  box(glass, 33, 56, 14, 18)
  box(ice, 34, 57, 12, 2)
  box(blue, 33, 69, 14, 5)
  box(ink, 39, 56, 2, 18)
  box(white, 37, 65, 1, 3)
  box(white, 42, 65, 1, 3)
  box(white, 30, 77, 20, 2)

  box(ink, 27, 41, 26, 9)
  box('#35546b', 28, 42, 24, 7)
  const letters = ['110101101101110', '111100110100111', '101101101101010',
    '100100100100111', '010101111101101', '110101110101110']
  letters.forEach((letter, i) => {
    for (const [index, pixel] of [...letter].entries()) {
      if (pixel === '1') box(phase === 1 ? ice : mint, 28 + i * 4 + (i >= 3 ? 1 : 0) + index % 3, 43 + Math.floor(index / 3), 1, 1)
    }
  })

  // Dish mount stays fixed while the antenna sweeps by a pixel.
  box(ink, 52, 24, 11, 4)
  box(steel, 56, 17, 3, 8)
  const offset = phase - 1
  box(ink, 49 + offset, 10, 3, 7)
  box(steel, 51 + offset, 12, 3, 7)
  box(white, 53 + offset, 15, 5, 4)
  box(steel, 57 + offset, 16, 6, 3)
  box(ink, 53 + offset, 19, 11, 2)
  box(ice, 57 + offset, 13, 5, 1)
  box(gold, 61 + offset, 11, 2, 2)
}

export const STATION_FRAMES = 6

const scribbledDigits = [
  ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  ['00110', '01010', '10010', '00010', '00010', '00010', '01111'],
  ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  ['10010', '10010', '10110', '11111', '00010', '00010', '00010'],
  ['11111', '10000', '10000', '11110', '00001', '10001', '01110'],
]

export function drawStation(context: CanvasRenderingContext2D, project: LabProjectId, phase = 0) {
  const box = painter(context)
  const blink = phase === 4 ? mint : '#527a79'

  function bench(x: number, width: number, top = 27) {
    box(ink, x, top, width, 8)
    box(steel, x + 1, top + 1, width - 2, 5)
    box(white, x + 1, top + 1, width - 2, 1)
    box(navy, x + 2, 34, 4, 3)
    box(navy, x + width - 6, 34, 4, 3)
  }

  function monitor(x: number, y: number, width: number, height: number) {
    box(ink, x, y, width, height)
    box('#264f66', x + 2, y + 2, width - 4, height - 4)
    box(blue, x + 2, y + 2, width - 4, 1)
    box(blink, x + width - 3, y + height - 2, 1, 1)
    box(navy, x + Math.floor(width / 2) - 1, y + height, 3, 4)
  }

  function cable(x: number, y: number, length: number) {
    box(navy, x, y, 1, 3)
    box(navy, x, y + 3, length, 1)
    box(blue, x + length - 1, y + 2, 1, 2)
  }

  switch (project) {
    case 'interntrack': {
      bench(0, 48, 28)
      cable(25, 23, 11)
      monitor(1, 7, 23, 16)
      monitor(25, 10, 15, 13)
      box(ice, 4, 11, 4, 8)
      for (const row of [11, 14, 17]) {
        box(row === 14 ? mint : glass, 10, row, 10, 1)
        box(blue, 12, row + 1, 6, 1)
      }
      for (let i = 0; i < 4; i++) {
        const height = 2 + (i * 2 + phase) % 5
        box(mint, 28 + i * 2, 20 - height, 1, height)
      }
      box(phase === 4 ? gold : glass, 11, [11, 11, 14, 14, 17, 17][phase], 2, 1)
      box(ink, 40, 16, 8, 19)
      box(steel, 41, 17, 5, 2)
      box(navy, 41, 20, 5, 13)
      for (const row of [21, 24, 27]) box(blue, 42, row, 3, 1)
      box(blink, 43, 31, 2, 1)
      box(ice, 10, 29, 18, 2)
      box(blue, 12, 30, 13, 1)
      break
    }
    case 'mixer': {
      const pink = '#dda9de'
      for (const x of [5, 35]) {
        box(ink, x, 10, 8, 18)
        box(blue, x + 1, 11, 6, 2)
        box(steel, x + 3, 15, 2, 2)
        box(pink, x + 2, 20, 4, 4)
        box(navy, x + 3, 21, 2, 2)
      }
      box(ink, 9, 22, 30, 15)
      box('#656b88', 10, 23, 28, 11)
      box(steel, 10, 23, 28, 1)
      box(navy, 11, 34, 26, 2)
      box(ink, 15, 11, 18, 11)
      for (let i = 0; i < 5; i++) {
        const height = 2 + (i * 3 + phase) % 7
        box(i === 4 ? gold : mint, 17 + i * 3, 20 - height, 2, height)
        box(ink, 13 + i * 5, 27, 1, 6)
        box(pink, 12 + i * 5, 28 + i % 3, 3, 1)
        box(gold, 13 + i * 5, 25, 1, 1)
      }
      break
    }
    case 'clipboard': {
      bench(6, 36)
      box(ink, 8, 5, 23, 24)
      box('#b5ac93', 9, 6, 21, 22)
      box('#e4d9b7', 10, 6, 19, 18)
      box(white, 11, 7, 17, 1)
      box(ink, 12, 9, 14, 11)
      box(ice, 13, 10, 12, 9)
      box(phase < 3 ? blue : '#96a7a2', 16, 12, 6, 1)
      box(phase < 3 ? '#96a7a2' : blue, 16, 14, 7, 1)
      box(phase === 2 || phase === 5 ? gold : '#8c8b71', 27, 23, 1, 1)
      box('#5d5a50', 19, 23, 8, 1)
      box(ink, 29, 19, 13, 13)
      box('#9e7857', 30, 20, 11, 11)
      box('#f2e7cb', 31, 21, 9, 8)
      box(steel, 33, 19, 5, 3)
      box(blue, 33, 24, 5, 1)
      box(steel, 33, 26, 4, 1)
      box(ice, 12, 29, 14, 2)
      break
    }
    case 'mnist': {
      bench(5, 38)
      monitor(20, 5, 22, 19)
      for (const [y, row] of scribbledDigits[phase].entries()) {
        for (const [x, pixel] of [...row].entries()) {
          if (pixel === '1') box(ice, 25 + x, 10 + y, 1, 1)
        }
      }
      box(mint, 34, 12, 4, 1)
      box(blue, 34, 15, 3, 1)
      cable(14, 19, 10)
      box(ink, 7, 23, 18, 10)
      box('#5f7e93', 8, 24, 16, 8)
      box('#374f68', 10, 25, 12, 5)
      box(ice, 13, 28, 6, 1)
      box(white, 16, 26, 6, 1)
      box(white, 22, 25, 2, 1)
      break
    }
    case 'mathlens': {
      bench(5, 38)
      box(navy, 5, 5, 22, 14)
      box('#f0eee1', 6, 6, 20, 11)
      box(steel, 6, 17, 20, 1)
      const equation = [[7, [7, 1, 7, 4, 7]], [11, [0, 2, 7, 2, 0]], [15, [7, 1, 7, 4, 7]],
        [19, [0, 7, 0, 7, 0]], [23, [5, 5, 7, 1, 1]]] as const
      for (const [left, rows] of equation) {
        rows.forEach((bits, row) => {
          for (let x = 0; x < 3; x++) {
            if (bits & (4 >> x)) box(blue, left + x, 9 + row, 1, 1)
          }
        })
      }
      monitor(28, 12, 15, 13)
      box(ice, 31, 16, 5, 1)
      box(ice, 31, 19, 7, 1)
      box(phase > 2 ? mint : glass, 37, 16 + phase % 3, 3, 1)
      box(phase === 1 ? gold : navy, 17, 21, 1, 1)
      cable(21, 24, 12)
      box(ink, 10, 20, 10, 6)
      box(steel, 11, 21, 7, 3)
      box(glass, 18, 21, 3, 3)
      box(navy, 14, 25, 2, 6)
      box(navy, 11, 30, 8, 2)
      break
    }
    case 'agar': {
      box(ink, 12, 3, 25, 34)
      box('#446487', 14, 4, 21, 32)
      box('#e6ae66', 15, 6, 19, 4)
      box('#8c5573', 15, 24, 19, 12)
      box('#65436b', 26, 27, 8, 8)
      box(gold, 29, 26, 2, 2)
      box(ink, 17, 31, 6, 4)
      box(ink, 16, 11, 17, 13)
      box('#284b61', 17, 12, 15, 11)
      const cell = (x: number, y: number, color: string) => {
        box(color, x + 1, y, 2, 4)
        box(color, x, y + 1, 4, 2)
        box(ice, x + 1, y + 1, 1, 1)
      }
      const drift = [0, 1, 2, 3, 2, 1][phase]
      cell(18 + drift, 14 + Math.floor(drift / 2), mint)
      cell(27 - drift, 18 - Math.floor(drift / 2), '#dfa4ca')
      box(gold, 19 + (phase * 3) % 11, 21, 1, 1)
      box(ice, 30 - phase % 3, 13, 1, 1)
      break
    }
  }
}

export function drawServer(context: CanvasRenderingContext2D, phase: number) {
  const box = painter(context)
  box(ink, 4, 2, 19, 32)
  box(steel, 5, 3, 17, 4)
  box(navy, 6, 7, 14, 25)
  for (let row = 0; row < 5; row++) {
    const y = 9 + row * 4
    box('#202e42', 7, y, 12, 3)
    box(blue, 8, y, 6, 1)
    const pulse = phase < 5 && row === phase
    box(pulse ? mint : '#527a79', 16, y + 1, 1, 1)
    box(phase === 3 && row === 4 ? gold : '#49636c', 18, y + 1, 1, 1)
  }
}
