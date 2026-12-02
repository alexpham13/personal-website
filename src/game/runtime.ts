import type { SectionId } from '../portfolioData'

export type SceneName = 'title' | 'world' | 'house' | 'bedroom'
export type GameplayScene = Exclude<SceneName, 'title'>
export type SceneEntry = 'default' | 'house-door' | 'stairs'
export type Direction = 0 | 1 | 2 | 3
export type Story = { title: string; paragraphs: readonly string[] }
export type Dialogue = { title: string; text: string; pages?: readonly string[]; section?: SectionId; story?: Story }
type Interaction =
  | { kind: 'dialogue'; message: Dialogue }
  | { kind: 'section'; section: SectionId }
  | { kind: 'travel'; scene: GameplayScene; entry: SceneEntry }

export type Landmark = { x: number; y: number; action: Interaction; prompt?: string; marker?: { kind: 'portfolio' | 'optional'; x?: number; y: number; width?: number } }

export type GameBridge = {
  interact: (action: Interaction) => void
  prompt: (label: string | null) => void
  enabled: () => boolean
  entry: () => SceneEntry
  touch: () => { direction: Direction | null; action: number }
}
