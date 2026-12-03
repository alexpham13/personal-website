function painter(context: CanvasRenderingContext2D) {
  return (color: string, x: number, y: number, width: number, height: number) => {
    context.fillStyle = color
    context.fillRect(x, y, width, height)
  }
}

const ink = '#49373a'
const brick = '#ad6556'
const wood = '#9b6d51'
const cream = '#f1d9ad'
const brass = '#e6af69'
const glass = '#6b9da7'
const teal = '#405f67'
const pale = '#c2ddd3'
const leaf = '#67805b'

export function drawOfficeExterior(context: CanvasRenderingContext2D) {
  const box = painter(context)
  box(ink, 10, 20, 60, 57)
  box(brick, 12, 23, 56, 52)
  box('#c77b64', 13, 24, 54, 25)
  for (let row = 0; row < 7; row++) {
    const y = 26 + row * 7
    box('#93584e', 13, y, 54, 1)
    for (let x = 16 + (row % 2) * 5; x < 67; x += 11) box('#93584e', x, y, 1, 6)
  }
  box(ink, 8, 18, 64, 8)
  box('#806357', 10, 17, 60, 4)
  box(cream, 10, 21, 60, 3)
  box('#bd9475', 11, 25, 58, 2)
  box(cream, 11, 71, 58, 4)
  box('#a07d67', 10, 75, 60, 2)

  for (const x of [15, 48]) {
    box(cream, x - 1, 43, 19, 24)
    box(ink, x, 44, 17, 21)
    box(glass, x + 1, 45, 15, 19)
    box(teal, x + 1, 60, 15, 4)
    box(pale, x + 2, 46, 8, 2)
    box(pale, x + 4, 48, 2, 5)
    box(ink, x + 8, 45, 1, 19)
    box(cream, x - 2, 66, 21, 2)
  }
  box(cream, 32, 48, 16, 27)
  box(ink, 33, 49, 14, 25)
  box(glass, 34, 51, 12, 20)
  box(pale, 35, 52, 8, 2)
  box(teal, 34, 68, 12, 4)
  box(cream, 42, 62, 2, 3)
  box(cream, 32, 77, 16, 2)

  box(ink, 25, 29, 30, 10)
  box('#74554d', 26, 30, 28, 8)
  const letters = [[2,5,5,5,2],[7,4,6,4,4],[7,4,6,4,4],[7,2,2,2,7],[3,4,4,4,3],[7,4,6,4,7]]
  letters.forEach((rows, index) => rows.forEach((bits, y) => {
    for (let x = 0; x < 3; x++) if (bits & (4 >> x)) box(cream, 28 + index * 4 + x, 31 + y, 1, 1)
  }))
  for (const x of [13, 60]) {
    box(ink, x, 69, 7, 7)
    box('#bd875e', x + 1, 70, 5, 5)
    box('#435c46', x - 1, 65, 9, 5)
    box(leaf, x + 1, 63, 5, 6)
    box('#a0a66d', x + 2, 63, 2, 3)
  }
}

export function drawOfficeProp(context: CanvasRenderingContext2D, kind: 'it' | 'racing' | 'resume' | 'reception', phase: number) {
  const box = painter(context)

  function desk() {
    box(ink, 2, 22, 44, 14)
    box('#6e7d91', 3, 23, 42, 7)
    box('#d9dbd8', 3, 23, 42, 2)
    box('#586578', 4, 30, 5, 6)
    box('#586578', 39, 30, 5, 6)
  }
  function screen(x: number, y: number, width: number) {
    box(ink, x, y, width, 15)
    box(teal, x + 2, y + 2, width - 4, 10)
    box(glass, x + 2, y + 2, width - 4, 1)
    box(brass, x + width - 3, y + 13, 1, 1)
    box(ink, x + 6, y + 15, 4, 4)
  }
  function chair(x: number) {
    box(ink, x, 27, 12, 10)
    box(teal, x + 1, 28, 10, 6)
    box(glass, x + 2, 28, 8, 1)
    box('#596473', x + 2, 35, 8, 1)
  }
  if (kind === 'resume') {
    box(ink, 11, 9, 26, 27)
    box('#657489', 12, 10, 24, 25)
    box('#bfc8cd', 12, 10, 24, 3)
    for (const y of [17, 25]) {
      box('#a0adbb', 14, y, 20, 6)
      box(ink, 21, y + 2, 6, 1)
    }
    box(ink, 16, 5, 17, 10)
    box(brass, 17, 6, 15, 8)
    box(cream, 20, 4, 10, 7)
    box(wood, 22, 6, 6, 1)
    return
  }

  desk()
  if (kind === 'it') {
    screen(7, 8, 18)
    box(pale, 11, 13, 7, 1)
    box(phase === 1 ? brass : pale, 11, 16, 5, 1)
    box(ink, 27, 15, 14, 10)
    box(glass, 29, 16, 10, 5)
    box(pale, 27, 22, 14, 2)
    box('#52624c', 5, 26, 8, 4)
    box(cream, 8, 26, 2, 2)
    box(ink, 29, 26, 9, 1)
    box(brass, 36, 25, 3, 3)
    chair(16)
  } else if (kind === 'racing') {
    screen(10, 7, 27)
    for (let i = 0; i < 4; i++) {
      const height = 2 + (i * 3 + phase) % 6
      box(i === 3 ? brass : pale, 14 + i * 4, 18 - height, 2, height)
    }
    box(ink, 30, 24, 13, 5)
    box(brick, 31, 23, 11, 4)
    box(pale, 35, 23, 4, 2)
    box(ink, 32, 27, 2, 2)
    box(ink, 40, 27, 2, 2)
    chair(16)
  } else {
    box(cream, 8, 18, 10, 8)
    box(wood, 10, 20, 6, 1)
    box(wood, 10, 22, 5, 1)
    box(ink, 31, 16, 7, 9)
    box(teal, 32, 17, 5, 4)
    box(pale, 33, 17, 3, 1)
    box('#52627a', 31, 24, 7, 2)
    box('#59677c', 4, 28, 40, 5)
    box('#8696ac', 8, 29, 32, 1)
  }
}
