import type { Dialogue } from './runtime'

export const buildingIntroductions = {
  house: {
    title: 'My House',
    text: 'Hey! I left you a note on the reading stand.',
    pages: ['My room’s upstairs if you want to look around.'],
  },
  lab: {
    title: 'Developer Lab',
    text: 'This is my lab. Each workstation has a project you can check out.',
  },
  office: {
    title: 'The Office',
    text: "Take a look at either workstation to see what I’ve done in IT support and data analytics.",
  },
  university: { title: 'University', text: 'This room is about what I’m studying at LSU and what I’m learning on my own.' },
} satisfies Record<string, Dialogue>

const animeFavorites = 'Attack on Titan is my favorite. I also like Jujutsu Kaisen and a good romance anime.'

export const houseDialogues = {
  note: {
    title: 'Reading stand',
    text: 'A note for whoever stops by.',
    story: {
      title: 'A note from Alex',
      paragraphs: [
        'Hey, I’m Alex! I study computer science at LSU. I like taking a random idea and seeing if I can turn it into something someone would actually use.',
        'I built this little town so you could get to know me while looking around. Make yourself at home!',
      ],
    },
  },
  books: {
    title: 'Bookshelf',
    text: 'A few things I’m learning outside class.',
    story: {
      title: 'What I’m learning',
      paragraphs: ['I’ve been reading about cloud infrastructure and machine learning. I like putting the book down and trying the idea for myself.'],
    },
  },
  desk: {
    title: 'Study desk',
    text: 'A note about what I’d like to build.',
    story: {
      title: 'At my desk',
      paragraphs: ['I want to make software someone else can actually use. Getting it to work on my own computer is only the first step.'],
    },
  },
  games: { title: 'Gaming setup', text: 'I play Valorant for the competition, but the team part is half the fun.' },
  basketball: { title: 'Basketball', text: 'I’m pass-first on the court. If someone’s open, I’m looking for the pass before my shot.' },
  anime: { title: 'Anime prints', text: animeFavorites },
  tv: { title: 'Television', text: animeFavorites },
} satisfies Record<string, Dialogue>

export const civicDialogue: Dialogue = {
  title: 'White Civic',
  text: 'That’s my 2025 Civic Hybrid. I like customizing cars, so of course it got a spot outside my house.',
}
