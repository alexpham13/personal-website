import type { Ref } from 'react'

const glyphs = {
  A: ['01110', '11011', '11011', '11111', '11011', '11011', '11011'],
  L: ['11000', '11000', '11000', '11000', '11000', '11000', '11111'],
  E: ['11111', '11000', '11000', '11110', '11000', '11000', '11111'],
  X: ['11011', '11011', '01010', '00100', '01010', '11011', '11011'],
  P: ['11110', '11011', '11011', '11110', '11000', '11000', '11000'],
  H: ['11011', '11011', '11011', '11111', '11011', '11011', '11011'],
  M: ['10001', '11011', '11111', '10101', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  D: ['11100', '10010', '10001', '10001', '10001', '10010', '11100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  N: ['10001', '11001', '11001', '10101', '10011', '10011', '10001'],
  ' ': [],
}

const title = 'ALEX PHAM'

export function PixelLetters({ text }: { text: string }) {
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className="letters" aria-hidden="true">
        {[...text].map((character, index) => {
          const rows = glyphs[character as keyof typeof glyphs]
          const pixels = rows.flatMap((row, y) => [...row].flatMap((bit, x) =>
            bit === '1' ? [`${x * 100}% ${y * 100}%`] : []))
          return (
            <span className="glyph" key={index}>
              {pixels.map((position) => (
                <i className="glyph-pixel" key={position} style={{ translate: position }} />
              ))}
            </span>
          )
        })}
      </span>
    </>
  )
}

export function PixelTitle({ ready, onOpen, buttonRef }: { ready: boolean; onOpen: () => void; buttonRef: Ref<HTMLButtonElement> }) {
  return (
    <h1 className="wordmark">
      <button ref={buttonRef} type="button" className="wordmark-button" disabled={!ready} aria-haspopup="dialog"
        aria-label="ALEX PHAM — About me" onClick={onOpen}>
        <PixelLetters text={title} />
        {ready && <span className="wordmark-note" aria-hidden="true">
          <svg viewBox="0 0 34 22" fill="none">
            <path d="M32 3C25 16 15 18 4 15m0 0 8-5m-8 5 7 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          tap me!
        </span>}
      </button>
    </h1>
  )
}
