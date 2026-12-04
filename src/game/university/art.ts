const purple = '#624480'
const deep = '#382a50'
const gold = '#e9b85c'
const cream = '#f6e7c5'
const stone = '#d5bb95'
const shade = '#a28a76'
const teal = '#325651'

type Box = (color: string, x: number, y: number, width: number, height: number) => void

function painter(ctx: CanvasRenderingContext2D): Box {
  return (color, x, y, width, height) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, width, height)
  }
}

function lsu(box: Box, x: number, y: number) {
  const letters = [[4, 4, 4, 4, 7], [7, 4, 7, 1, 7], [5, 5, 5, 5, 7]]
  letters.forEach((rows, i) => rows.forEach((bits, row) => {
    for (let col = 0; col < 3; col++) if (bits & (4 >> col)) box(gold, x + i * 4 + col, y + row, 1, 1)
  }))
}

export function drawUniversityExterior(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b(deep, 7, 35, 66, 40)
  b(stone, 9, 35, 62, 38)
  b('#e9d6ad', 11, 37, 58, 33)
  b(shade, 9, 64, 62, 8)
  b(deep, 5, 34, 70, 6)
  for (let y = 0; y < 16; y++) {
    const half = 4 + y * 2
    b(y < 2 ? deep : purple, 40 - half, 18 + y, half * 2, 1)
    if (y > 4) b(stone, 43 - half, 18 + y, half * 2 - 6, 1)
  }
  b(cream, 7, 34, 66, 3)
  b(deep, 31, 29, 18, 9)
  lsu(b, 35, 31)
  for (const x of [13, 49]) {
    b(deep, x, 43, 18, 19)
    b('#70979d', x + 1, 44, 16, 16)
    b('#b8c9b9', x + 2, 45, 14, 3)
    b(teal, x + 8, 45, 2, 14)
  }
  b(deep, 31, 47, 18, 27)
  b('#646488', 33, 49, 14, 23)
  b('#aeb3ba', 34, 51, 12, 9)
  b(deep, 39, 49, 2, 23)
  b(gold, 37, 63, 1, 3)
  b(gold, 42, 63, 1, 3)
  for (const x of [10, 26, 48, 64]) {
    b(shade, x, 40, 6, 32)
    b(cream, x, 39, 4, 31)
    b(stone, x + 3, 42, 1, 24)
    b(cream, x - 1, 39, 7, 3)
    b(cream, x - 1, 69, 7, 3)
  }
  b(stone, 10, 73, 60, 3)
  b(cream, 28, 76, 24, 3)
}

export function drawClassroomWall(ctx: CanvasRenderingContext2D) {
  const b = painter(ctx)
  b('#b7a793', 16, 0, 160, 32)
  b('#e8dcc1', 18, 3, 156, 23)
  b('#faf0d4', 18, 3, 156, 2)
  b('#c9b99e', 18, 24, 156, 3)
  b('#807569', 16, 28, 160, 3)
  b('#605952', 16, 31, 160, 1)

  // Pennant and clock
  b('#99754a', 22, 7, 22, 1)
  for (let y = 0; y < 15; y++) {
    const inset = Math.max(0, y - 9)
    b(deep, 24 + inset, 8 + y, 19 - inset * 2, 1)
    b(y > 8 ? purple : '#75538c', 25 + inset, 8 + y, 17 - inset * 2, 1)
  }
  lsu(b, 28, 11)
  b('#625653', 122, 6, 10, 8)
  b('#625653', 123, 5, 8, 10)
  b(cream, 124, 7, 6, 6)
  b('#625653', 126, 8, 1, 3)
  b('#625653', 127, 10, 2, 1)

  // Chalkboard, chalk ledge and an if statement in 3×5 pixel lettering.
  b('#59433e', 63, 8, 56, 20)
  b('#9a7054', 64, 8, 54, 2)
  b('#263f3c', 65, 10, 52, 15)
  b('#36534b', 66, 11, 50, 12)
  const chalk = ['### ### .#. #.# ..# ### .#. .##', '.#. #.. #.. #.# .#. #.. ..# .#.', '.#. ##. #.. .#. #.. ### ..# ##.', '.#. #.. #.. #.# .#. ..# ..# .#.', '### #.. .#. #.# ..# ### .#. .##']
  chalk.forEach((row, y) => [...row].forEach((pixel, x) => {
    if (pixel === '#') b('#d5dfbc', 70 + x, 14 + y, 1, 1)
  }))
  b('#9a7054', 62, 25, 58, 2)
  b('#e9debc', 108, 24, 5, 1)
  b('#5a6f62', 69, 21, 17, 1)

  b('#82786c', 144, 6, 25, 19)
  b('#bcab93', 145, 6, 23, 17)
  b('#607a80', 147, 8, 19, 13)
  b('#a8c4bd', 148, 9, 17, 8)
  for (const x of [149, 159]) {
    b('#dce2c7', x, 10, 4, 2)
    b('#c2d6c9', x, 12, 2, 2)
  }
  b('#7e8e75', 148, 18, 17, 2)
  b('#a59c88', 156, 8, 2, 13)
  b(cream, 143, 22, 27, 2)
  b(shade, 144, 24, 25, 1)
}

export function drawClassroomProp(ctx: CanvasRenderingContext2D, id: 'education' | 'learning' | 'skills' | 'desk') {
  const b = painter(ctx)
  const outline = '#4d3932'
  const darkWood = '#704f3e'
  const wood = '#a57654'
  const top = '#c7986b'

  if (id === 'learning') {
    b(outline, 8, 11, 32, 26)
    b(wood, 9, 12, 30, 23)
    b(top, 9, 12, 30, 2)
    for (const y of [15, 24]) {
      b(darkWood, 11, y, 26, 8)
      for (const [i, color] of ['#758d69', '#ac6563', '#626d87', '#d1ae64', '#608d85'].entries()) {
        const h = 5 + i % 3
        b(color, 12 + i * 5, y + 8 - h, 3 + i % 2, h)
        b(cream, 12 + i * 5, y + 9 - h, 2, 1)
      }
      b(top, 10, y + 8, 28, 1)
    }
    b(darkWood, 12, 35, 4, 3)
    b(darkWood, 32, 35, 4, 3)
    return
  }

  const student = id === 'desk'
  const x = student ? 13 : id === 'skills' ? 8 : 4
  const width = 48 - x * 2
  const y = student ? 20 : 24
  b(outline, x + 2, y + 5, 3, student ? 7 : 9)
  b(outline, x + width - 5, y + 5, 3, student ? 7 : 9)
  b(wood, x + 3, y + 6, 1, student ? 5 : 7)
  b(wood, x + width - 4, y + 6, 1, student ? 5 : 7)
  b(outline, x, y, width, 8)
  b(top, x + 1, y, width - 2, 4)
  b(wood, x + 1, y + 4, width - 2, 2)
  b(darkWood, x + 2, y + 6, width - 4, 1)

  if (student) {
    b(outline, 19, 29, 10, 8)
    b('#5a726c', 20, 30, 8, 4)
    b('#789189', 20, 30, 8, 1)
    b('#465952', 19, 34, 10, 2)
    b(outline, 20, 37, 1, 1)
    b(outline, 27, 37, 1, 1)
    b('#eee2bd', 17, 19, 8, 4)
    b('#a38f78', 21, 19, 1, 4)
    b('#646c55', 28, 21, 4, 1)
    return
  }

  b(outline, x + width - 11, y + 6, 9, 8)
  b(wood, x + width - 10, y + 7, 7, 6)
  b(darkWood, x + width - 10, y + 9, 7, 1)
  b(cream, x + width - 8, y + 8, 3, 1)
  b(cream, x + width - 8, y + 11, 3, 1)
  if (id === 'education') {
    b('#56716b', 20, 16, 9, 8)
    b('#76918a', 21, 16, 7, 2)
    b(cream, 11, 22, 11, 4)
    b('#a8957a', 13, 23, 6, 1)
    b('#698175', 28, 23, 7, 2)
    return
  }

  b('#4c5352', 13, 6, 22, 15)
  b('#8d9690', 14, 6, 20, 13)
  b('#334946', 15, 8, 18, 9)
  for (const [i, bar] of [8, 11, 6].entries()) {
    b(i === 1 ? '#d4bf77' : '#a5c6a7', 17 + i, 10 + i * 2, bar, 1)
  }
  b('#8d9690', 22, 20, 5, 3)
  b('#4c5352', 19, 23, 11, 1)
  b('#efe2bc', 14, 25, 15, 2)
  b('#666a62', 16, 25, 10, 1)
  b('#efe2bc', 32, 25, 3, 2)
}
