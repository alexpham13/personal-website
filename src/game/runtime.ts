import type { GameProgress } from './npcData'
import type { LabProjectId, OfficeExperienceId, SectionId } from '../portfolioData'

export type SceneName = 'title' | 'world' | 'house' | 'bedroom' | 'lab' | 'office' | 'university' | 'battle' | 'post-office'
export type GameplayScene = Exclude<SceneName, 'title'>
export type SceneEntry = 'default' | 'house-door' | 'lab-door' | 'office-door' | 'university-door' | 'stairs' | 'backyard' | 'post-door'
export type Direction = 0 | 1 | 2 | 3
export type Story = { title: string; paragraphs: readonly string[]; project?: LabProjectId; experience?: OfficeExperienceId; resume?: boolean; skills?: readonly { title: string; tags?: readonly string[] }[] }
export type Dialogue = { title: string; text: string; pages?: readonly string[]; section?: SectionId; story?: Story; contactMenu?: boolean }
type Interaction =
  | { kind: 'encounter' }
  | { kind: 'dialogue'; message: Dialogue }
  | { kind: 'story'; story: Story }
  | { kind: 'section'; section: SectionId }
  | { kind: 'travel'; scene: GameplayScene; entry: SceneEntry }

export type Landmark = { x: number; y: number; action: Interaction | ((player: { x: number; y: number }) => Interaction); prompt?: string; marker?: { kind: 'portfolio' | 'optional'; x?: number; y: number; width?: number } }

export type GameBridge = {
  interact: (action: Interaction) => void
  progress: () => GameProgress
  prompt: (label: string | null) => void
  enabled: () => boolean
  entry: () => SceneEntry
  touch: () => { direction: Direction | null; action: number }
}
