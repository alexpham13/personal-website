import type { SectionId } from '../portfolioData'

export type SceneName = 'title' | 'world' | 'house' | 'bedroom'
export type GameplayScene = Exclude<SceneName, 'title'>
export type SceneEntry = 'default' | 'house-door' | 'stairs'
export type Direction = 0 | 1 | 2 | 3
export type Dialogue = { title: string; text: string }
type Interaction =
  | { kind: 'dialogue'; message: Dialogue }
  | { kind: 'section'; section: SectionId }
  | { kind: 'travel'; scene: GameplayScene; entry: SceneEntry }

export type Landmark = { x: number; y: number; action: Interaction; prompt?: string }

export type GameBridge = {
  interact: (action: Interaction) => void
  prompt: (label: string | null) => void
  enabled: () => boolean
  entry: () => SceneEntry
  touch: () => { direction: Direction | null; action: number }
}
