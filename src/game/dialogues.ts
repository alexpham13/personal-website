import { roomNotes } from '../portfolioData'
import type { Dialogue } from './runtime'

export const buildingIntroductions = {
  house: {
    title: 'My House',
    text: 'Welcome in. There’s a note about Alex on the reading stand.',
    pages: ['The stairs lead to Alex’s room, where you can look around.'],
  },
  lab: { title: 'Developer Lab', text: 'See what Alex has been building.' },
  office: { title: 'Office', text: 'This is where Alex’s work experience is shared.' },
  university: { title: 'University', text: 'Explore Alex’s education and technical skills.' },
  postOffice: { title: 'Post Office', text: 'Find ways to get in touch with Alex.' },
  achievementHall: { title: 'Achievement Hall', text: 'This hall is reserved for Alex’s accomplishments.' },
} satisfies Record<string, Dialogue>

export const houseDialogues = {
  note: { title: 'Reading stand', text: 'A handwritten note introduces Alex and his interest in software engineering.', section: 'about' },
  books: { title: 'Bookshelf', text: 'An introduction to Alex is tucked between the books.', section: 'about' },
  desk: { title: 'Study desk', text: 'The papers on the desk introduce Alex’s computer science studies at LSU.', section: 'education' },
  ...roomNotes,
} satisfies Record<string, Dialogue>
