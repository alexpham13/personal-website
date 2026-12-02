export const WIDTH = 480
export const HEIGHT = 270

type Point = readonly [number, number]

function paint(ctx: CanvasRenderingContext2D, points: readonly Point[], color: string) {
  ctx.fillStyle = color
  ctx.beginPath()
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  ctx.closePath()
  ctx.fill()
}

function pixel(ctx: CanvasRenderingContext2D, color: string, x: number, y: number, w = 1, h = 1) {
  ctx.fillStyle = color
  ctx.fillRect(x, y, w, h)
}

function randomizer(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function pine(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, dark: string, light: string) {
  pixel(ctx, dark, x - 1, y - 5, 3, 7)
  for (let row = 0; row < size; row++) {
    const tier = size / 3
    const width = Math.max(1, Math.floor(row * .22 + (row % tier) * .25))
    pixel(ctx, dark, x - width, y - size + row, width * 2 + 1, 1)
    if (width > 2 && row % 5 < 2) pixel(ctx, light, x - width + 1, y - size + row, width - 1)
  }
}

function ridge(ctx: CanvasRenderingContext2D, points: Point[], color: string) {
  // Rasterize the ridgeline explicitly so diagonal slopes keep hard pixel edges.
  for (let i = 1; i < points.length; i++) {
    const [left, top] = points[i - 1]
    const [right, bottom] = points[i]
    for (let x = left; x < right; x++) {
      const y = Math.round(top + (bottom - top) * (x - left) / (right - left))
      pixel(ctx, color, x, y, 1, HEIGHT - y)
    }
  }
}

export function drawTitle(ctx: CanvasRenderingContext2D) {
  const rand = randomizer(27)
  const sky = ['#241d3e', '#322347', '#442c50', '#573554', '#704053', '#8f4c5a',
    '#ad5d60', '#c36e65', '#d9836d', '#ea9b78', '#f3b180', '#f8c18b']
  sky.forEach((color, row) => pixel(ctx, color, 0, row * 13, WIDTH, 13))
  for (let i = 0; i < 92; i++) {
    pixel(ctx, i % 7 ? '#a77e92' : '#ead0ae', Math.floor(rand() * WIDTH), Math.floor(rand() * 82))
  }

  for (let row = -21; row <= 21; row++) {
    const radius = Math.floor(Math.sqrt(441 - row * row))
    pixel(ctx, row < 8 ? '#ffd79a' : '#ffbf82', 342 - radius, 114 + row, radius * 2 + 1)
  }

  for (let i = 0; i < 85; i++) {
    const x = Math.floor(rand() * WIDTH)
    const y = 82 + Math.floor(rand() * 62)
    pixel(ctx, y > 112 ? '#e29377' : '#ae6270', x, y, 3 + Math.floor(rand() * 31), i % 4 ? 1 : 2)
  }

  ridge(ctx, [[0,136],[23,119],[42,124],[70,96],[81,104],[97,98],[129,121],[153,116],
    [178,132],[203,124],[224,133],[247,119],[268,126],[288,114],[318,139],[357,132],[389,106],
    [407,112],[433,88],[446,101],[458,98],[480,113]], '#78506b')
  ridge(ctx, [[0,144],[25,130],[52,137],[73,113],[91,121],[109,117],[152,147],[181,138],
    [208,151],[238,139],[272,151],[304,139],[329,145],[361,130],[383,137],[426,108],[451,119],[480,108]], '#554363')
  ridge(ctx, [[0,148],[35,139],[74,155],[112,144],[160,160],[197,155],[224,163],[259,153],
    [295,164],[338,147],[376,152],[425,130],[459,138],[480,130]], '#3e3b55')

  for (let x = 0; x < WIDTH; x += 4) {
    const shore = 170 + Math.round(5 * Math.sin(x / 28)) + Math.round(4 * Math.cos(x / 17))
    pine(ctx, x, shore, 5 + Math.floor(rand() * 13), '#283748', '#38465a')
  }

  pixel(ctx, '#35485a', 0, 174, WIDTH, 96)
  for (let i = 0; i < 355; i++) {
    const x = Math.floor(rand() * WIDTH)
    const y = 175 + Math.floor(rand() * 87)
    const reflected = Math.abs(x - 342) < (y - 164) * 1.65 && y < 217
    pixel(ctx, reflected ? ['#65576a', '#946e75', '#d08b7b'][i % 3] : ['#40586a', '#526376', '#293e53'][i % 3],
      x, y, Math.floor(rand() * 14) + 2)
  }

  const front: Point[] = [[0,222],[25,208],[47,208],[78,220],[104,223],[134,234],[174,241],
    [205,238],[241,224],[265,217],[287,218],[307,205],[336,201],[360,191],[396,191],[424,182],[480,186]]
  ridge(ctx, front, '#233747')
  ridge(ctx, front.map(([x, y]) => [x, y + 5]), '#263e46')
  ridge(ctx, front.map(([x, y]) => [x, y + 23]), '#1c303d')
  paint(ctx, [[142,270],[185,256],[225,255],[265,242],[284,228],[313,216],[334,216],
    [324,222],[297,230],[282,247],[246,263],[225,270]], '#58535b')
  paint(ctx, [[158,270],[188,260],[227,260],[270,245],[287,230],[316,219],[324,219],[294,232],
    [277,249],[238,264],[219,270]], '#8b706b')

  drawCabin(ctx, 315, 213)
  for (const [x, y, size] of [[19,244,67],[43,232,48],[63,226,34],[84,237,28],[112,244,35],
    [378,217,44],[402,220,57],[431,213,63],[456,237,77],[479,247,92],[7,264,83],[53,263,39]]) {
    pine(ctx, x, y, size, '#162a37', '#29424a')
  }
  for (let i = 0; i < 115; i++) {
    const x = Math.floor(rand() * WIDTH)
    const y = 240 + Math.floor(rand() * 30)
    if (x > 145 && x < 287) continue
    pixel(ctx, i % 9 ? '#344a4d' : '#8b7972', x, y, i % 3 + 1)
  }
}

function drawCabin(ctx: CanvasRenderingContext2D, x: number, y: number) {
  pixel(ctx, '#182934', x - 5, y - 2, 45, 4)
  pixel(ctx, '#775351', x + 2, y - 16, 29, 16)
  pixel(ctx, '#533c44', x + 24, y - 16, 9, 16)
  for (let row = 3; row < 16; row += 3) pixel(ctx, '#98635a', x + 3, y - row, 20)
  pixel(ctx, '#413643', x + 24, y - 33, 5, 12)
  pixel(ctx, '#9f6866', x + 23, y - 34, 7, 2)
  for (let row = 0; row < 15; row++) {
    pixel(ctx, row % 3 ? '#934f56' : '#b9716a', x + 12 - row, y - 29 + row, 12 + row * 2)
  }
  pixel(ctx, '#432f40', x - 3, y - 15, 42, 3)
  pixel(ctx, '#372c3a', x + 13, y - 9, 7, 9)
  pixel(ctx, '#ffca83', x + 5, y - 10, 5, 5)
  pixel(ctx, '#bc7259', x + 7, y - 10, 1, 5)
  pixel(ctx, '#f7ac70', x + 25, y - 9, 4, 4)
}

export function drawWorld(ctx: CanvasRenderingContext2D) {
  const rand = randomizer(115)
  pixel(ctx, '#52735a', 0, 0, WIDTH, HEIGHT)
  for (let y = 0; y < HEIGHT; y += 8) {
    for (let x = 0; x < WIDTH; x += 8) {
      if (rand() < .57) pixel(ctx, rand() < .5 ? '#5e7d60' : '#46644f', x + 2, y + 3, 3, 1)
    }
  }
  pixel(ctx, '#8d785f', 205, 0, 66, HEIGHT)
  pixel(ctx, '#b49b74', 209, 0, 58, HEIGHT)
  for (let i = 0; i < 140; i++) {
    pixel(ctx, i % 2 ? '#a38b69' : '#c5a980', 211 + Math.floor(rand() * 52), Math.floor(rand() * HEIGHT), 2)
  }
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 15; col++) {
      const x = col * 34 + (row % 2) * 13
      if (x < 191 || x > 288) pine(ctx, x, 31 + row * 43 + Math.floor(rand() * 13), 24 + Math.floor(rand() * 18), '#2d4d44', '#416251')
    }
  }
  drawCabin(ctx, 283, 116)
}
