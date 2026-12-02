import { useEffect, useRef, useState } from 'react'
import { GameCanvas, type SceneName } from './game/GameCanvas'
import { createSoundtrack, playStartupCue } from './game/sound'
import { PixelLetters, PixelTitle } from './PixelTitle'
import { TownDialogue } from './TownDialogue'
import type { Dialogue } from './game/town/map'
import './App.css'

type Transition = 'closing' | 'opening' | null
function allowIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function App() {
  const [scene, setScene] = useState<SceneName>('title')
  const [dialogue, setDialogue] = useState<Dialogue | null>(null)
  const [transition, setTransition] = useState<Transition>(null)
  const [intro, setIntro] = useState(allowIntro)
  const playingIntro = scene === 'title' && intro && !transition
  const [sound, setSound] = useState(false)
  const [soundAvailable, setSoundAvailable] = useState(() => typeof AudioContext !== 'undefined')
  const audio = useRef<AudioContext | null>(null)
  const changingSound = useRef(false)
  const startButton = useRef<HTMLButtonElement>(null)
  const worldHeading = useRef<HTMLHeadingElement>(null)
  const previousScene = useRef(scene)
  const skipped = useRef(false)

  function skipIntro() {
    skipped.current = true
    setIntro(false)
  }

  function playIntroCue() {
    if (sound && audio.current?.state === 'running') playStartupCue(audio.current)
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = () => {
      if (motion.matches) setIntro(false)
    }
    motion.addEventListener('change', onMotionChange)
    return () => motion.removeEventListener('change', onMotionChange)
  }, [])

  function changeScene() {
    if (!transition) {
      setDialogue(null)
      setTransition('closing')
    }
  }

  useEffect(() => {
    if (scene !== 'title' || transition) return
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key !== 'Enter' && event.code !== 'Space') || event.repeat
        || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
      if (intro) {
        if (event.key === 'Enter') {
          event.preventDefault()
          skipIntro()
        }
        return
      }
      if (event.target instanceof HTMLElement && event.target.closest('button')) return
      event.preventDefault()
      setTransition('closing')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [scene, transition, intro])

  function advanceTransition(phase: Exclude<Transition, null>) {
    if (phase === 'closing') {
      if (scene === 'world') setIntro(allowIntro())
      setScene(scene === 'title' ? 'world' : 'title')
      setTransition('opening')
    } else {
      setTransition(null)
    }
  }

  useEffect(() => {
    if (transition) return
    if (previousScene.current === scene && !skipped.current) return
    if (scene === 'title' && intro) return
    previousScene.current = scene
    skipped.current = false
    if (scene === 'world') worldHeading.current?.focus()
    else startButton.current?.focus()
  }, [scene, transition, intro])

  useEffect(() => () => {
    void audio.current?.close()
    audio.current = null
  }, [])

  async function toggleSound() {
    if (changingSound.current) return
    changingSound.current = true
    try {
      if (!audio.current) {
        audio.current = new AudioContext()
        createSoundtrack(audio.current)
      }
      if (sound) await audio.current.suspend()
      else await audio.current.resume()
      setSound(!sound)
    } catch {
      void audio.current?.close()
      audio.current = null
      setSoundAvailable(false)
    } finally {
      changingSound.current = false
    }
  }

  return (
    <main className={`quest quest--${scene}${scene === 'title' && intro ? ' intro' : ''}${playingIntro ? ' intro--playing' : ''}`}>
      <GameCanvas scene={scene} town={{
        open: setDialogue,
        dialogueActive: () => dialogue !== null,
        enabled: () => scene === 'world' && transition === null,
      }} />
      {scene === 'title' && <div className="screen-frame" aria-hidden="true" />}
      {scene === 'title' ? (
        <div className="title-screen" inert={intro}>
          <PixelTitle />
          <p className="subtitle">VOL. I — ORIGINS</p>
          <button ref={startButton} className="start-button" onClick={changeScene} disabled={!!transition}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && event.animationName === 'title-appear' && playingIntro) setIntro(false)
            }}>
            <span className="start-icon" aria-hidden="true" />
            <span>PRESS START</span>
          </button>
        </div>
      ) : (
        <>
          <header className="town-banner">
            <h1 ref={worldHeading} tabIndex={-1}>Origins Town</h1>
          </header>
          {dialogue && (
            <TownDialogue
              message={dialogue}
              onClose={() => {
                setDialogue(null)
                worldHeading.current?.focus()
              }}
            />
          )}
        </>
      )}
      <footer className="controls" inert={scene === 'title' && intro}>
        {scene === 'title' && <p className="key-hint"><kbd>Enter</kbd><span> or </span><kbd>Space</kbd></p>}
        {scene === 'world' && (
          <>
            <button className="back-button" onClick={changeScene} disabled={!!transition}>Back to title</button>
            <p className="town-hint">Move <kbd>WASD</kbd> / Arrows · Read <kbd>E</kbd> / <kbd>Space</kbd></p>
          </>
        )}
        {soundAvailable && (
          <button className="sound-button" onClick={toggleSound} aria-label="Background music" aria-pressed={sound}>
            <span className={`sound-icon ${sound ? 'sound-icon--on' : ''}`} aria-hidden="true">
              <i /><i /><i />
            </span>
            Sound {sound ? 'on' : 'off'}
          </button>
        )}
      </footer>
      {scene === 'title' && intro && (
        <div className="startup-card">
          <p className="production-credit" onAnimationStart={playIntroCue}>
            <PixelLetters text="A PHAMIO PRODUCTION" />
          </p>
        </div>
      )}
      {playingIntro && (
        <button className="skip-intro" onClick={skipIntro}>
          <span>Skip opening</span>
        </button>
      )}
      {transition && (
        <div
          className={`shutter shutter--${transition}`}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) advanceTransition(transition)
          }}
        />
      )}
    </main>
  )
}

export default App
