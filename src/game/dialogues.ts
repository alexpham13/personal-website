import type { Dialogue } from './runtime'

export const buildingIntroductions = {
  house: {
    title: 'My House',
    text: 'Hey, welcome in! I left a little intro on the reading stand.',
    pages: ['My room’s upstairs. Feel free to look around.'],
  },
  lab: { title: 'Developer Lab', text: 'See what Alex has been building.' },
  office: { title: 'Office', text: 'This is where Alex’s work experience is shared.' },
  university: { title: 'University', text: 'Explore Alex’s education and technical skills.' },
  postOffice: { title: 'Post Office', text: 'Find ways to get in touch with Alex.' },
  achievementHall: { title: 'Achievement Hall', text: 'This hall is reserved for Alex’s accomplishments.' },
} satisfies Record<string, Dialogue>

const animeFavorites = 'Attack on Titan is my favorite. I also like Jujutsu Kaisen and a good romance anime.'

export const houseDialogues = {
  note: { title: 'Reading stand', text: 'Hey, I’m Alex! I study computer science at LSU and like turning random ideas into projects. Stick around if you want to know more.', section: 'about' },
  books: { title: 'Bookshelf', text: 'I like digging into programming, cloud infrastructure, and machine learning. There’s always something new to try.', section: 'about' },
  desk: { title: 'Study desk', text: 'I want to build software people can actually use and rely on. I’m working toward becoming a software engineer who can do that well.', section: 'education' },
  games: { title: 'Gaming setup', text: 'Valorant is my go-to when I’m in the mood for competitive games. I enjoy the teamwork as much as the competition.' },
  basketball: { title: 'Basketball', text: 'I love playing basketball. I’m pass-first, so I’m usually looking for the open teammate before I look for my own shot.' },
  anime: { title: 'Anime prints', text: animeFavorites },
  tv: { title: 'Television', text: `If I’m putting on anime, there’s a good chance it’s something from my favorites. ${animeFavorites}` },
} satisfies Record<string, Dialogue>

export const civicDialogue: Dialogue = {
  title: 'White Civic',
  text: 'This is my 2025 Honda Civic Hybrid. Customizing cars is another hobby of mine. It’s fun to put my own spin on what I drive.',
}
