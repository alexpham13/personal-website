import { useEffect, useRef, useState } from 'react'
import { TownDialogue } from './TownDialogue'
import { battleOptions, type BattleOption } from './game/encounter/mechanics'

const commands = Object.keys(battleOptions) as BattleOption[]

export function Battle({ onExit, onTick, soundControl }: {
  onExit: () => void
  onTick?: () => void
  soundControl: React.ReactNode
}) {
  const [round, setRound] = useState<'intro' | BattleOption | null>('intro')
  const menu = useRef<HTMLDivElement>(null)
  const result = round && round !== 'intro' ? battleOptions[round] : undefined
  const dialogue = result
    ? { title: 'Battle', text: result.pages[0], pages: result.pages.slice(1) }
    : { title: 'Wild encounter', text: 'A wild LEBRON appeared!' }

  useEffect(() => {
    if (round === null) menu.current?.querySelector('button')?.focus()
  }, [round])

  return (
    <>
      <header className="battle-top">
        <section className="battle-status" aria-label="Opponent: LeBron, level 23, full health">
          <div><strong>LEBRON</strong><span>Lv.23</span></div>
          <div className="battle-health" aria-hidden="true"><span>HP</span><i /></div>
        </section>
        <div className="battle-tools">
          {soundControl}
          <button type="button" onClick={onExit}>Leave battle</button>
        </div>
      </header>

      {result && <div className={`battle-effect battle-effect--${round?.toLowerCase()}`} aria-hidden="true"><i /></div>}

      {round === null ? (
        <section className="battle-command">
          <p>What will you do?</p>
          <div ref={menu} className="battle-options" onKeyDown={(event) => {
            const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[event.key]
            if (offset === undefined) {
              if (event.key === 'Escape') setRound('Run')
              return
            }
            event.preventDefault()
            const buttons = [...event.currentTarget.querySelectorAll('button')]
            const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
            buttons[(index + offset + buttons.length) % buttons.length]?.focus()
          }}>
            {commands.map((option) => <button type="button" key={option} onClick={() => setRound(option)}>{option}</button>)}
          </div>
        </section>
      ) : (
        <TownDialogue key={round} message={dialogue} onTick={onTick} onDismiss={onExit}
          onClose={() => result?.exits ? onExit() : setRound(null)}
          onSection={() => {}} onStory={() => {}} />
      )}
    </>
  )
}
