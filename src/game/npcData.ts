import { labProjects, type LabProjectId } from '../portfolioData'
import type { Dialogue, Direction } from './runtime'

export type NpcDefinition = {
  id: string
  name: string
  spawn: { x: number; y: number; facing: Direction }
  route?: readonly { x: number; y: number; pause: number; look?: Direction }[]
  lines: readonly (string | readonly [string, ...string[]])[]
  rareLine?: { chance: number; text: string }
  contactMenu?: boolean
  tribute?: { unlocked: (progress: GameProgress) => boolean; message: Dialogue }
}

export type NpcProgress = {
  x: number
  y: number
  facing: Direction
  next: number
  wait: number
  line: number
  tributeSeen: boolean
}

export type GameProgress = { projects: Set<LabProjectId>; npcs: Map<string, NpcProgress>; encounter: { cooldown: number } }

export const ricky: NpcDefinition = {
  id: 'ricky',
  name: 'Ricky',
  spawn: { x: 256, y: 101, facing: 0 },
  lines: [
    'Yo, finished another project already? I got another ready for ya.',
    "Yea I'm pretty goated.",
    'CSC 4700? Bro, that class is easy.',
    'No LLMs for this project.',
    'Have you applied to more internships yet?',
  ],
  tribute: {
    unlocked: ({ projects }) => (Object.keys(labProjects) as LabProjectId[]).every((id) => projects.has(id)),
    message: {
      title: 'Ricky',
      text: 'Not bad for a freshman. Keep building.',
      story: {
        title: 'Special thanks',
        paragraphs: ['Special thanks to Ricky for mentoring me throughout my freshman year and pushing me to become a better developer.'],
      },
    },
  },
}

export const mike: NpcDefinition = {
  id: 'mike',
  name: 'Mike the Tiger',
  spawn: { x: 174, y: 275, facing: 0 },
  lines: ['Geaux Tigers!', 'Welcome to LSU!', 'roar'],
}

export function nextNpcDialogue(definition: NpcDefinition, state: NpcProgress, progress: GameProgress, random = Math.random): Dialogue {
  if (definition.tribute && !state.tributeSeen && definition.tribute.unlocked(progress)) {
    state.tributeSeen = true
    return definition.tribute.message
  }
  const rare = definition.rareLine
  if (rare && state.line >= definition.lines.length && random() < rare.chance) {
    return { title: definition.name, text: rare.text }
  }
  const line = definition.lines[state.line++ % definition.lines.length]
  const [text, ...pages] = typeof line === 'string' ? [line] : line
  return { title: definition.name, text, pages, contactMenu: definition.contactMenu }
}

export const backyardCaretaker: NpcDefinition = {
  id: 'backyard-caretaker',
  name: 'Old Man',
  spawn: { x: 194, y: 96, facing: 0 },
  lines: [
    "I've lived here for many years... but lately, something strange has been lurking in that tall grass.",
    'I heard something back there last night. Go check it out for me',
  ],
}


export const mailman: NpcDefinition = {
  id: 'post-office-mailman',
  name: 'Mailman',
  spawn: { x: 96, y: 54, facing: 0 },
  lines: ['Welcome to the Post Office! Looking to get in touch with Alex? How may I help you?'],
  contactMenu: true,
}


export const mckenna: NpcDefinition = {
  id: 'mckenna',
  name: 'McKenna',
  spawn: { x: 450, y: 429, facing: 0 },
  lines: [
    ["Hi! I'm McKenna, Alex's girlfriend!", "Willow Pond is my favorite place in this town. It's nice to relax and have some peace."],
    'Alex spends so much time working on his projects...',
    ["I'm really proud of how far he's come.", 'Make sure you visit his Developer Lab before you leave!'],
  ],
  rareLine: { chance: .1, text: "If you're a recruiter, you should definitely hire him. ♡" },
}
