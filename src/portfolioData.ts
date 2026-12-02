export const sectionIds = ['about', 'projects', 'experience', 'education', 'achievements', 'contact'] as const
export type SectionId = typeof sectionIds[number]

type Entry = {
  title: string
  detail: string
  note?: string
  tags?: readonly string[]
  link?: ProfileLink
  pending?: boolean
}
type Section = { label: string; entries: Entry[] }
type ProfileLink = { label: string; href: string }

export const profile = {
  name: 'Alex Pham',
  series: 'VOL. I — ORIGINS',
  professionalSubtitle: 'Software engineering student',
  headline: 'Computer science at LSU, with a focus on software engineering.',
  titleIntroduction: [
    "I'm a first-year Computer Science student at Louisiana State University, concentrating in Software Engineering.",
    "I enjoy combining creativity and technology to build things that are both useful and fun. I'm currently working in IT support while exploring full-stack development, cloud computing, and AI.",
    'Welcome to my little world. Feel free to explore!',
  ],
  introduction: "Hey! I'm a first-year Computer Science student at LSU concentrating in Software Engineering. I enjoy building things that solve real problems, experimenting with new technologies, and turning random ideas into actual projects. I'm currently working in IT support while exploring full-stack development, cloud infrastructure, and AI/ML.",
  links: [
    { label: 'GitHub', href: 'https://github.com/alexpham13' },
  ] as ProfileLink[],
  email: 'alexbaopham@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/alex-pham13/',
  resumeUrl: null as string | null,
}

export const university = 'Louisiana State University (LSU)'
const education: Entry = {
  title: 'Education',
  detail: `${university} · Computer Science, Software Engineering concentration.`,
  note: 'Expected graduation: May 2030 · Current GPA: 4.0',
}

export const sections: Record<SectionId, Section> = {
  about: {
    label: 'About Me',
    entries: [
      { title: 'Introduction', detail: profile.introduction },
      education,
      { title: 'Career interests', detail: 'Software engineering, full-stack development, backend engineering, cloud infrastructure, and artificial intelligence and machine learning.' },
      { title: 'Career goals', detail: 'I want to become a software engineer who builds useful, reliable, and scalable applications while continuously learning and growing as a developer.' },
      { title: 'Availability', detail: 'Seeking paid Summer 2027 software engineering internships. Available May 10–August 13, 2027. Open to relocation and remote opportunities.' },
    ],
  },
  projects: {
    label: 'Projects',
    entries: [
      {
        title: 'InternTrack AI',
        detail: 'A full-stack web app for keeping track of internship applications in one place.',
        tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
        link: { label: 'Open InternTrack AI', href: 'https://interntrack-ai.com' },
      },
      { title: 'Volume Mixer', detail: 'A macOS utility for adjusting the volume of individual applications, built with SwiftUI and Core Audio.' },
      { title: 'Clipboard History', detail: 'A macOS clipboard manager that keeps a persistent history of copied text and images.' },
      { title: 'Handwritten Digit Classifier', detail: 'A Python machine learning project that uses MNIST and lets users try handwritten-digit recognition interactively.' },
      { title: 'MathLens', detail: 'An experimental tool that combines computer vision, OCR, and symbolic computation to read and solve math in real time.' },
      { title: 'Agar.io Clone', detail: 'A browser-based recreation of Agar.io.' },
      {
        title: 'Origins',
        detail: 'A Pokémon-inspired personal portfolio with an explorable RPG town and a traditional portfolio view.',
        tags: ['React', 'TypeScript', 'Phaser', 'Vite'],
      },
    ],
  },
  experience: {
    label: 'Experience',
    entries: [{ title: 'IT support', detail: 'Currently working in IT support.' }],
  },
  education: {
    label: 'Education & Skills',
    entries: [
      education,
      { title: 'Languages', detail: '', tags: ['Java', 'Python', 'Swift', 'JavaScript', 'TypeScript'] },
      { title: 'Frameworks', detail: '', tags: ['React', 'FastAPI', 'SwiftUI', 'Phaser'] },
      { title: 'Tools and technologies', detail: '', tags: ['Git', 'GitHub', 'Docker', 'PostgreSQL', 'Nginx', 'Linux', 'Vite'] },
    ],
  },
  achievements: {
    label: 'Achievements',
    entries: [{ title: 'Accomplishments and certifications', detail: 'Confirmed accomplishments and credentials will be listed here.', pending: true }],
  },
  contact: { label: 'Contact', entries: [] },
}

export function resumeDownload() {
  if (profile.resumeUrl) return { href: profile.resumeUrl, filename: 'Alex-Pham-Resume.pdf', draft: false }
  const lines = [
    profile.name, 'Résumé draft — provided details only', profile.headline, '', profile.introduction, '',
    ...(['education', 'experience', 'projects'] as const).flatMap((id) => [
      sections[id].label,
      ...sections[id].entries.filter((entry) => !entry.pending).map((entry) =>
        `${entry.title}: ${[entry.detail, entry.note, entry.tags?.join(', '), entry.link?.href].filter(Boolean).join(' · ')}`),
      '',
    ]),
    `Email: ${profile.email}`,
    ...profile.links.map((link) => `${link.label}: ${link.href}`),
    `LinkedIn: ${profile.linkedIn}`,
  ]
  return { href: `data:text/plain;charset=utf-8,${encodeURIComponent(lines.join('\n'))}`, filename: 'Alex-Pham-Resume-Draft.txt', draft: true }
}
