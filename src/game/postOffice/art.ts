const ink = '#40344c'
const purple = '#765491'
const cream = '#fae8ba'
const brass = '#c29558'
const aqua = '#77a4aa'

function painter(ctx: CanvasRenderingContext2D) {
  return (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
}

function envelope(box: ReturnType<typeof painter>, x: number, y: number) {
  box('#574152', x, y, 14, 9)
  box(cream, x + 1, y + 1, 12, 7)
  for (let i = 0; i < 5; i++) {
    box(brass, x + i + 2, y + i + 1, 1, 1)
    box(brass, x + 11 - i, y + i + 1, 1, 1)
  }
  box('#e1c390', x + 2, y + 7, 10, 1)
}

export function drawPostExterior(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#374438', 9, 72, 62, 6)
  b(ink, 10, 44, 60, 29)
  b('#dfc699', 12, 45, 56, 27)
  b(cream, 13, 46, 54, 20)
  for (let i = 0; i < 20; i++) {
    const inset = Math.max(0, 12 - i)
    b(ink, 6 + inset, 26 + i, 68 - inset * 2, 1)
    if (i > 1 && i < 18) {
      b(i % 5 === 4 ? '#593e70' : purple, 7 + inset, 26 + i, 66 - inset * 2, 1)
      if (i % 5 === 1) b('#9472ac', 9 + inset, 26 + i, 62 - inset * 2, 1)
    }
  }
  b('#b185ab', 9, 44, 62, 2)
  b(ink, 29, 29, 22, 15)
  b('#a872a4', 30, 30, 20, 13)
  envelope(b, 33, 32)
  for (const x of [15, 52]) {
    b(ink, x, 51, 13, 11)
    b(aqua, x + 1, 52, 11, 8)
    b('#c3d7c8', x + 2, 53, 9, 2)
    b('#74647a', x + 6, 52, 1, 8)
    b('#b3936d', x - 1, 62, 15, 2)
  }
  b(ink, 30, 50, 20, 23)
  b('#5d858d', 32, 52, 16, 19)
  for (const x of [33, 41]) {
    b('#9dbeb9', x, 53, 6, 14)
    b('#cedac7', x + 1, 54, 2, 8)
    b(cream, x + 2, 64, 2, 1)
  }
  b(ink, 39, 52, 2, 20)
  b('#c2a383', 27, 73, 26, 2)
  b(cream, 29, 72, 22, 2)
}

export function drawPostRoom(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#4c4359', 0, 0, 192, 160)
  b('#d5bc9c', 16, 0, 160, 33)
  b('#e9dac1', 17, 2, 158, 27)
  b('#fff0cc', 17, 3, 158, 2)
  b('#9e829f', 16, 26, 160, 4)
  b('#756282', 16, 30, 160, 3)
  for (let y = 32; y < 144; y += 8) {
    for (let x = 16; x < 176; x += 8) {
      b((x + y) % 16 ? '#d9d4d2' : '#e5dfd6', x, y, 8, 8)
      b('#c6bdc3', x + 7, y, 1, 8)
      b('#c6bdc3', x, y + 7, 8, 1)
    }
  }
  b('#bd9db6', 80, 144, 32, 16)
  b('#e8ceae', 80, 144, 32, 2)
  b('#725678', 77, 109, 38, 32)
  b('#a487a4', 78, 110, 36, 29)
  b('#ddbf82', 81, 113, 30, 23)
  b('#8e7197', 82, 114, 28, 21)
  envelope(b, 89, 120)
  b(ink, 85, 7, 22, 16)
  b('#a98ba7', 86, 8, 20, 14)
  envelope(b, 89, 10)

  for (const x of [31, 129]) {
    b('#726079', x, 9, 32, 21)
    b('#b28ba2', x + 1, 10, 30, 19)
    for (const y of [12, 20]) {
      for (let slot = 0; slot < 4; slot++) {
        const left = x + 3 + slot * 7
        b('#68536c', left, y, 6, 6)
        if ((slot + y / 4) % 3) {
          b('#c1a480', left + 1, y + 3, 4, 2)
          b(cream, left + 1, y + 3, 4, 1)
        }
      }
    }
  }
}

export function drawPostCounter(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#b1a2ae', 3, 37, 82, 3)
  b('#665374', 1, 19, 84, 18)
  b('#a78aa4', 3, 25, 80, 9)
  b('#cfb2bd', 6, 25, 74, 3)
  b('#f0d7ae', 2, 19, 82, 5)
  b('#fcdfb8', 4, 19, 78, 1)
  b('#b29289', 4, 23, 78, 1)
  envelope(b, 69, 13)
  b('#433e51', 12, 6, 15, 13)
  b('#9198a1', 13, 7, 13, 10)
  b('#3b686b', 14, 8, 11, 7)
  b('#92c2ac', 15, 9, 7, 1)
  b('#92c2ac', 15, 11, 5, 1)
  b('#827a88', 18, 18, 3, 2)
  b('#e0cec4', 14, 21, 14, 2)
}

export function drawPostBench(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#b1a2ae', 4, 15, 29, 3)
  b(ink, 2, 5, 30, 10)
  b('#637f89', 4, 5, 26, 6)
  b('#84a4a4', 4, 6, 26, 2)
  b('#a4bcb6', 5, 11, 24, 2)
  b('#64556b', 5, 14, 3, 3)
  b('#64556b', 26, 14, 3, 3)
}

export function drawPostPlant(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#b1a2ae', 4, 18, 12, 2)
  b('#a8796d', 4, 12, 10, 7)
  b('#dba98b', 5, 12, 7, 4)
  b('#52745a', 2, 5, 13, 7)
  b('#6c9669', 4, 3, 10, 7)
  b('#9fba80', 6, 2, 5, 4)
  b('#52745a', 8, 8, 2, 4)
}
