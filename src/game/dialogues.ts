import type { Dialogue } from './runtime'

export const buildingIntroductions = {
  house: {
    title: 'My House',
    text: 'Hey, welcome in! I left a little intro on the reading stand.',
    pages: ['My room’s upstairs. Feel free to look around.'],
  },
  lab: {
    title: 'Developer Lab',
    text: 'Welcome to my Developer Lab! This is where my random ideas turn into actual software.',
    pages: ["Explore the workstations to see what I've been building!"],
  },
  office: {
    title: 'The Office',
    text: "Welcome to my workspace! This is where you can learn about my professional experience and what I've learned along the way.",
  },
  university: { title: 'University', text: 'Explore Alex’s education and technical skills.' },
  postOffice: { title: 'Post Office', text: 'Find ways to get in touch with Alex.' },
  achievementHall: { title: 'Achievement Hall', text: 'This hall is reserved for Alex’s accomplishments.' },
} satisfies Record<string, Dialogue>

const animeFavorites = 'Attack on Titan is my favorite. I also like Jujutsu Kaisen and a good romance anime.'

export const houseDialogues = {
  note: {
    title: 'Reading stand',
    text: 'I left a note here for anyone who wandered in.',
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
    text: 'A few subjects I keep coming back to.',
    story: {
      title: 'What I’m learning',
      paragraphs: ['I like digging into programming, cloud infrastructure, and machine learning. My favorite part is getting past the reading and trying an idea out for myself.'],
    },
  },
  desk: {
    title: 'Study desk',
    text: 'I wrote down the kind of work I’d like to do.',
    story: {
      title: 'At my desk',
      paragraphs: ['I want to become a software engineer who builds useful, reliable applications. I like the challenge of making something that works as well for someone using it as it does on my own computer.'],
    },
  },
  games: { title: 'Gaming setup', text: 'Valorant is my go-to when I’m in the mood for competitive games. I enjoy the teamwork as much as the competition.' },
  basketball: { title: 'Basketball', text: 'I love playing basketball. I’m pass-first, so I’m usually looking for the open teammate before I look for my own shot.' },
  anime: { title: 'Anime prints', text: animeFavorites },
  tv: { title: 'Television', text: `If I’m putting on anime, there’s a good chance it’s something from my favorites. ${animeFavorites}` },
} satisfies Record<string, Dialogue>

export const civicDialogue: Dialogue = {
  title: 'White Civic',
  text: 'This is my 2025 Honda Civic Hybrid. Customizing cars is another hobby of mine. It’s fun to put my own spin on what I drive.',
}
