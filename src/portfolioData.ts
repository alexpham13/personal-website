export const sectionIds = ['about', 'projects', 'experience', 'education', 'achievements', 'contact'] as const
export type SectionId = typeof sectionIds[number]

type Entry = {
  title: string
  detail: string
  note?: string
  pending?: boolean
}
type Section = { label: string; entries: Entry[] }
type ProfileLink = { label: string; href: string }

export const profile = {
  name: 'Alex Pham',
  series: 'VOL. I — ORIGINS',
  professionalSubtitle: 'Software engineering student',
  availability: null as string | null,
  headline: 'Computer science at LSU, with a focus on software engineering.',
  introduction: 'I’m Alex Pham. I’m interested in software engineering, and I built Origins to share my work and give visitors a feel for how I approach a project.',
  links: [
    { label: 'GitHub', href: 'https://github.com/alexpham13' },
  ] as ProfileLink[],
  email: null as string | null,
  linkedIn: null as string | null,
  resumeUrl: null as string | null,
}

export const university = 'Louisiana State University (LSU)'
const lsuEducation = `${university} · Computer Science, Software Engineering.`

export const sections: Record<SectionId, Section> = {
  about: {
    label: 'About Me',
    entries: [
      { title: 'Introduction', detail: profile.introduction },
      { title: 'Education', detail: lsuEducation },
      { title: 'Career interests', detail: 'Software engineering and building interactive software.' },
      { title: 'Career goals', detail: 'Specific roles and longer-term ambitions will be added here.', pending: true },
    ],
  },
  projects: {
    label: 'Projects',
    entries: [{
      title: 'Alex Pham — VOL. I: ORIGINS',
      detail: 'An interactive portfolio that pairs a Phaser RPG town with a conventional portfolio view. Both experiences use the same information.',
      note: 'React · TypeScript · Phaser · Vite',
    }],
  },
  experience: {
    label: 'Experience',
    entries: [{ title: 'Work Experience', detail: 'Roles, organizations, dates, and contributions will be added here.', pending: true }],
  },
  education: {
    label: 'Education & Skills',
    entries: [
      { title: 'Education', detail: lsuEducation },
      { title: 'Technical Skills', detail: 'React, TypeScript, Phaser, and Vite are used in this portfolio.', note: 'Demonstrated in Origins' },
      { title: 'Additional skills', detail: 'Other languages, tools, and coursework will be added here.', pending: true },
    ],
  },
  achievements: {
    label: 'Achievements',
    entries: [{ title: 'Accomplishments and certifications', detail: 'Confirmed accomplishments and credentials will be listed here.', pending: true }],
  },
  contact: {
    label: 'Contact',
    entries: [{ title: 'Contact Information', detail: 'A contact email and LinkedIn profile will be added here.', pending: true }],
  },
}

export const roomNotes = {
  games: { title: 'Gaming setup', text: 'A gaming PC and two monitors. More about Alex’s gaming interests will be added here.' },
  basketball: { title: 'Basketball', text: 'A basketball by the bed. More about Alex’s interests outside software will be added here.' },
  anime: { title: 'Anime prints', text: 'A few anime-inspired prints decorate the room. Favorite series have yet to be added.' },
} as const

export function resumeDownload() {
  if (profile.resumeUrl) return { href: profile.resumeUrl, filename: 'Alex-Pham-Resume.pdf', draft: false }
  const lines = [
    profile.name, 'Résumé draft — provided details only', profile.headline, '', profile.introduction, '',
    ...(['education', 'projects'] as const).flatMap((id) => [
      sections[id].label,
      ...sections[id].entries.filter((entry) => !entry.pending).map((entry) => `${entry.title}: ${entry.detail}`),
      '',
    ]),
    ...profile.links.map((link) => `${link.label}: ${link.href}`),
    ...(profile.linkedIn ? [`LinkedIn: ${profile.linkedIn}`] : []),
  ]
  return { href: `data:text/plain;charset=utf-8,${encodeURIComponent(lines.join('\n'))}`, filename: 'Alex-Pham-Resume-Draft.txt', draft: true }
}
