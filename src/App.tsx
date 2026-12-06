import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameProgress } from './game/npcData'
import { buildingIntroductions } from './game/dialogues'
import { GameCanvas } from './game/GameCanvas'
import { createSoundtrack, playEncounterCue, playStartupCue, playTextTick } from './game/sound'
import { PixelLetters, PixelTitle } from './ui/PixelTitle'
import { ContactMenu } from './ui/ContactMenu'
import { TownDialogue } from './ui/TownDialogue'
import { GameMenu, type Panel } from './ui/GameMenu'
import { StoryPanel } from './ui/StoryPanel'
import { profile, sectionIds } from './portfolio/portfolioData'
import { Portfolio } from './portfolio/Portfolio'
import { TouchControls } from './ui/TouchControls'
import type { Dialogue, Direction, GameBridge, SceneEntry, SceneName, Story } from './game/runtime'
import { Battle } from './ui/Battle'
import { encounterDiscoveryKey } from './game/encounter/mechanics'
import './App.css'
import './ui/Battle.css'
import './MobileGame.css'

type Transition = { phase: 'closing' | 'opening'; scene: SceneName; entry: SceneEntry; fade: boolean }
const buildingIntroByScene: Partial<Record<SceneName, Dialogue>> = { house: buildingIntroductions.house, lab: buildingIntroductions.lab, office: buildingIntroductions.office, university: buildingIntroductions.university }
const sceneTitles = { world: 'Origins Town', house: 'My House · First Floor', bedroom: 'My House · Bedroom', lab: 'Developer Lab', office: 'The Office', university: 'University', battle: 'Wild encounter', 'post-office': 'Post Office' }

function allowIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function App() {
  const [scene, setScene] = useState<SceneName>('title')
  const [contactMenu, setContactMenu] = useState(false)
  const [dialogue, setDialogue] = useState<Dialogue | null>(null)
  const [transition, setTransition] = useState<Transition | null>(null)
  const [entry, setEntry] = useState<SceneEntry>('default')
  const [panel, setPanel] = useState<Panel | null>(null)
  const [nearby, setNearby] = useState<string | null>(null)
  const [story, setStory] = useState<Story | null>(null)
  const [portfolio, setPortfolio] = useState(() =>
    ['portfolio-top', ...sectionIds].some((id) => window.location.hash === '#' + id),
  )
  const touch = useRef<{ direction: Direction | null; action: number }>({ direction: null, action: 0 })
  const moveTouch = useCallback((direction: Direction | null) => { touch.current.direction = direction }, [])
  const [intro, setIntro] = useState(allowIntro)
  const playingIntro = scene === 'title' && intro && !transition
  const [sound, setSound] = useState(false)
  const [soundAvailable, setSoundAvailable] = useState(() => typeof AudioContext !== 'undefined')
  const audio = useRef<AudioContext | null>(null)
  const changingSound = useRef(false)
  const titleName = useRef<HTMLButtonElement>(null)
  const startButton = useRef<HTMLButtonElement>(null)
  const portfolioButton = useRef<HTMLButtonElement>(null)
  const worldHeading = useRef<HTMLHeadingElement>(null)
  const previousScene = useRef(scene)
  const skipped = useRef(false)
  const progress = useRef<GameProgress>({ projects: new Set(), npcs: new Map(), encounter: { cooldown: 0 } })
  const introducedBuildings = useRef(new Set<SceneName>())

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

  function closePanel() {
    setPanel(null)
    requestAnimationFrame(() => worldHeading.current?.focus())
  }

  function closeContactMenu() {
    setContactMenu(false)
    setDialogue({ title: 'Mailman', text: "Thanks for stopping by! Don't be a stranger!" })
  }

  function travel(destination: SceneName, entrance: SceneEntry = 'default') {
    if (transition) return
    touch.current.direction = null
    setDialogue(null)
    setContactMenu(false)
    setPanel(null)
    setNearby(null)
    setTransition({ phase: 'closing', scene: destination, entry: entrance, fade: scene !== 'title' && destination !== 'title' })
  }

  function openPortfolio() {
    touch.current.direction = null
    setPanel(null)
    if (contactMenu) closeContactMenu()
    history.replaceState(history.state, '', '#portfolio-top')
    setPortfolio(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function playFromPortfolio() {
    if (scene === 'title') {
      setScene('world')
      setEntry('default')
    } else {
      requestAnimationFrame(() => {
        if (dialogue) document.getElementById('town-dialogue')?.focus({ preventScroll: true })
        else portfolioButton.current?.focus({ preventScroll: true })
      })
    }
    setPortfolio(false)
    if (window.location.hash) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const bridge: GameBridge = {
    interact: (action) => {
      touch.current.direction = null
      if (action.kind === 'encounter') {
        if (sound && audio.current?.state === 'running') playEncounterCue(audio.current)
        try {
          localStorage.setItem(encounterDiscoveryKey, 'discovered')
        } catch {
          // Storage can be disabled without preventing the encounter.
        }
        travel('battle')
      }
      else if (action.kind === 'dialogue') setDialogue(action.message)
      else if (action.kind === 'story') {
        if (action.story.project) progress.current.projects.add(action.story.project)
        setStory(action.story)
      }
      else travel(action.scene, action.entry)
    },
    progress: () => progress.current,
    prompt: setNearby,
    enabled: () => scene !== 'title' && !portfolio && !transition && !dialogue && !contactMenu && !panel && !story,
    entry: () => entry,
    touch: () => touch.current,
  }

  useEffect(() => {
    if (transition || portfolio || story || contactMenu || scene === 'battle') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return
      if (scene !== 'title') {
        if (event.key === 'Escape' && !dialogue && !panel) {
          event.preventDefault()
          touch.current.direction = null
          setPanel('menu')
        }
        return
      }

      if (event.key !== 'Enter' && event.code !== 'Space') return
      if (intro) {
        if (event.key === 'Enter') {
          event.preventDefault()
          skipIntro()
        }
        return
      }
      if (event.target instanceof HTMLElement && event.target.closest('button, a')) return
      event.preventDefault()
      setTransition({ phase: 'closing', scene: 'world', entry: 'default', fade: false })
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [scene, transition, intro, dialogue, panel, portfolio, story, contactMenu])

  function advanceTransition() {
    if (!transition) return
    if (transition.phase === 'closing') {
      if (transition.scene === 'title') setIntro(allowIntro())
      setEntry(transition.entry)
      setScene(transition.scene)
      setTransition({ ...transition, phase: 'opening' })
    } else {
      const destination = transition.scene
      const welcome = buildingIntroByScene[destination]
      if (welcome && !introducedBuildings.current.has(destination)) {
        introducedBuildings.current.add(destination)
        setDialogue(welcome)
      }
      setTransition(null)
    }
  }

  useEffect(() => {
    if (transition || portfolio) return
    if (previousScene.current === scene && !skipped.current) return
    if (scene === 'title' && intro) return
    previousScene.current = scene
    skipped.current = false
    if (scene === 'title') startButton.current?.focus()
    else if (!dialogue) worldHeading.current?.focus()
  }, [scene, transition, intro, portfolio, dialogue])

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

  const soundControl = soundAvailable && (
    <button className="sound-button" onClick={toggleSound} aria-label="Background music" aria-pressed={sound}>
      <span className={`sound-icon ${sound ? 'sound-icon--on' : ''}`} aria-hidden="true"><i /><i /><i /></span>
      Sound {sound ? 'on' : 'off'}
    </button>
  )
  const textTick = sound ? () => {
    if (audio.current?.state === 'running') playTextTick(audio.current)
  } : undefined

  return (
    <>
    <div hidden={portfolio}>
    <main className={`quest quest--${scene === 'title' ? 'title' : 'world'}${scene === 'battle' ? ' quest--battle' : ''}${scene !== 'title' && scene !== 'world' ? ' quest--inside' : ''}${scene !== 'title' && scene !== 'battle' ? ' quest--explore' : ''}${scene === 'title' && intro ? ' intro' : ''}${playingIntro ? ' intro--playing' : ''}`}>
      <GameCanvas scene={scene} bridge={bridge} paused={portfolio} />
      {scene === 'title' && <div className="screen-frame" aria-hidden="true" />}
      {scene === 'title' ? (
        <div className="title-screen" inert={intro}>
          <PixelTitle buttonRef={titleName} ready={!intro && !transition}
            onOpen={() => setStory({ title: "Hi, I'm Alex!", paragraphs: profile.titleIntroduction })} />
          <p className="subtitle">VOL. I — ORIGINS</p>
          <button ref={startButton} className="start-button" onClick={() => travel('world')} disabled={!!transition}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget && event.animationName === 'title-appear' && playingIntro) setIntro(false)
            }}>
            <span className="start-icon" aria-hidden="true" />
            <span>PRESS START</span>
          </button>
          <button className="portfolio-skip" onClick={openPortfolio} disabled={!!transition}>SKIP TO PORTFOLIO</button>
        </div>
      ) : scene === 'battle' ? (
        !transition && <Battle onExit={() => travel('world', 'backyard')} onTick={textTick} soundControl={soundControl} />
      ) : (
        <>
          <header className="town-banner">
            <h1 ref={worldHeading} tabIndex={-1}>{sceneTitles[scene]}</h1>
          </header>
          <div className="town-header-actions">
          <button ref={portfolioButton} type="button" className="town-menu-button town-portfolio-button"
            onClick={openPortfolio} disabled={!!transition}>View Portfolio</button>
          <button type="button" className="town-menu-button" aria-haspopup="dialog" aria-keyshortcuts="Escape"
            onClick={() => {
              touch.current.direction = null
              setDialogue(null)
              setPanel('menu')
            }} disabled={!!transition || contactMenu}>
            <span className="town-menu-icon" aria-hidden="true"><i /><i /><i /></span>
            MENU
          </button>
          </div>
          {contactMenu && <ContactMenu onClose={closeContactMenu} />}
          {dialogue && (
            <TownDialogue
              key={dialogue.title}
              message={dialogue}
              onStory={(nextStory) => {
                setDialogue(null)
                setStory(nextStory)
              }}
              onTick={textTick}
              onDismiss={dialogue.contactMenu ? () => setDialogue(null) : undefined}
              onClose={() => {
                setDialogue(null)
                if (dialogue.contactMenu) setContactMenu(true)
                else worldHeading.current?.focus()
              }}
            />
          )}
        </>
      )}
      {scene !== 'battle' && <footer className="controls" inert={scene === 'title' && intro}>
        {scene === 'title' && <p className="key-hint"><kbd>Enter</kbd><span> or </span><kbd>Space</kbd></p>}
        {scene !== 'title' && (
          <>
            <button className="back-button" onClick={() => travel('title')} disabled={!!transition}>Back to title</button>
            <p className="town-hint">
              {nearby ? <><kbd>[E]</kbd> {nearby}</>
                : <><kbd>WASD</kbd><span className="town-hint-extra"> / Arrows</span> · <kbd>E</kbd><span className="town-hint-extra"> / Space</span></>}
            </p>
          </>
        )}
        {soundControl}
      </footer>}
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
      {scene !== 'title' && scene !== 'battle' && !dialogue && !contactMenu && !panel && !story && !transition && (
        <TouchControls nearby={nearby} move={moveTouch}
          interact={() => { touch.current.action++ }} />
      )}
      {story && <StoryPanel story={story} showLinks={scene === 'title'} onClose={() => {
        setStory(null)
        requestAnimationFrame(() => (scene === 'title' ? titleName.current : worldHeading.current)?.focus())
      }} />}
      {panel && <GameMenu panel={panel} onSelect={setPanel} onClose={closePanel} onPortfolio={openPortfolio} />}
      {transition && (
        <div
          key={transition.phase}
          className={`shutter shutter--${transition.phase}${transition.scene === 'battle' ? ' shutter--encounter' : transition.fade ? ' shutter--fade' : ''}`}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) advanceTransition()
          }}
        />
      )}
    </main>
    </div>
    {portfolio && <Portfolio onPlay={playFromPortfolio} returning={scene !== 'title'} />}
    </>
  )
}

export default App
