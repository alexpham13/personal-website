export const sectionIds = ['about', 'projects', 'experience', 'education', 'contact'] as const
export type SectionId = typeof sectionIds[number]

type Entry = {
  title: string
  organization?: string
  dates?: string
  contributions?: readonly string[]
  detail: string
  note?: string
  tags?: readonly string[]
  link?: ProfileLink
  repository?: string
}
type Section = { label: string; entries: Entry[] }
type ProfileLink = { label: string; href: string }

export const profile = {
  name: 'Alex Pham',
  series: 'VOL. I — ORIGINS',
  professionalSubtitle: 'Software engineering student',
  titleIntroduction: [
    "I’m a first-year computer science student at LSU, concentrating in software engineering.",
    "I work in IT support and build projects on the side. Lately I’ve been learning more about full-stack development, cloud infrastructure, and machine learning.",
    'I made this town to share what I’m working on. Have a look around.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/alexpham13' },
  ] as ProfileLink[],
  email: 'alexbaopham@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/alex-pham13/',
  instagram: 'https://www.instagram.com/alrxpham/',
  resumeUrl: `${import.meta.env.BASE_URL}assets/Alex-Pham-Resume.pdf`,
}

export const introduction = profile.titleIntroduction.slice(0, 2).join(' ')

export const contactOptions = [
  { label: 'Email', href: `mailto:${profile.email}`, external: false },
  { label: 'LinkedIn', href: profile.linkedIn, external: true },
  ...profile.links.map((link) => ({ ...link, external: true })),
  { label: 'Instagram', href: profile.instagram, external: true },
]

export const university = 'Louisiana State University (LSU)'
const education: Entry = {
  title: 'Education',
  detail: `${university} · B.S. in Computer Science, Software Engineering concentration.`,
  note: 'Expected graduation: May 2030 · Current GPA: 4.0',
}

const coursework: Entry = {
  title: 'Coursework',
  detail: 'I’ve been studying object-oriented programming and calculus at LSU.',
}
const learning: Entry = {
  title: 'Currently learning',
  detail: 'I’m learning more about cloud infrastructure, AI and machine learning, collaborative software engineering, and backend development.',
}
const technicalSkills: readonly Entry[] = [
  { title: 'Languages', detail: '', tags: ['Java', 'Python', 'Swift', 'TypeScript', 'JavaScript'] },
  { title: 'Frameworks and databases', detail: '', tags: ['React', 'FastAPI', 'SwiftUI', 'Phaser', 'PostgreSQL'] },
  { title: 'Tools and technologies', detail: '', tags: ['Docker', 'Git', 'GitHub', 'Linux', 'Cloud deployment', 'Nginx', 'Vite'] },
]

export const universityStories = {
  education: { title: 'Professor’s desk', paragraphs: [`I’m pursuing a B.S. in Computer Science at ${university}, concentrating in Software Engineering.`, education.note!] },
  coursework: { title: 'Coursework', paragraphs: [coursework.detail] },
  skills: { title: 'Technical skills', paragraphs: ['I use these languages and tools for coursework and personal projects.'], skills: technicalSkills },
  learning: { title: 'Currently learning', paragraphs: [learning.detail] },
}

type LabProject = Entry & {
  story: string
  tags: readonly string[]
}

export const labProjects: Record<LabProjectId, LabProject> = {
  interntrack: {
    repository: 'https://github.com/alexpham13/internship-tracker',
    title: 'InternTrack AI',
    detail: 'A full-stack web app for keeping track of internship applications in one place.',
    story: 'I built InternTrack AI because I kept track of internship applications across tabs and notes. Building it took me from a React form to deploying the FastAPI server and PostgreSQL database.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    link: { label: 'Live Demo', href: 'https://interntrack-ai.com' },
  },
  mixer: {
    repository: 'https://github.com/alexpham13/Volume-Mixer',
    title: 'macOS Volume Mixer',
    detail: 'A macOS utility for adjusting the volume of individual applications, built with SwiftUI and Core Audio.',
    story: 'I wanted to turn down one app on my Mac without turning down everything else. I built the mixer in SwiftUI and used Core Audio for the per-app controls.',
    tags: ['SwiftUI', 'Core Audio'],
  },
  clipboard: {
    repository: 'https://github.com/alexpham13/mac-clipboard-history',
    title: 'Clipboard History',
    detail: 'A macOS clipboard manager that keeps a persistent history of copied text and images.',
    story: 'I built this for those times when I copy something and immediately need what I copied before. The Mac app keeps a history of text and images, even after I quit it.',
    tags: ['Swift', 'SwiftUI', 'macOS'],
  },
  mnist: {
    repository: 'https://github.com/alexpham13/mnist-digit-classifier',
    title: 'MNIST Digit Classifier',
    detail: 'A Python machine learning project that uses MNIST and lets users try handwritten-digit recognition interactively.',
    story: 'I used Python and MNIST to build a handwritten-digit classifier. You can draw a digit and see what the model guesses.',
    tags: ['Python', 'Machine learning', 'MNIST'],
  },
  mathlens: {
    title: 'MathLens',
    detail: 'An experimental tool that combines computer vision, OCR, and symbolic computation to read and solve math in real time.',
    story: 'MathLens started with a question: can I point a camera at a math problem and get an answer in real time? I used OCR to read the problem and symbolic computation to solve it.',
    tags: ['Computer vision', 'OCR', 'Symbolic computation'],
  },
  agar: {
    repository: 'https://github.com/alexpham13/agar-clone',
    title: 'Agar.io Clone',
    detail: 'A browser-based recreation of Agar.io.',
    story: 'I recreated Agar.io in the browser to see how much of the game comes from one simple rule: eat to get bigger.',
    tags: ['Browser game'],
  },
}

export type LabProjectId = 'interntrack' | 'mixer' | 'clipboard' | 'mnist' | 'mathlens' | 'agar'

export const originsProject: LabProject = {
  title: 'Origins',
  detail: 'A Pokémon-inspired personal portfolio with an explorable RPG town and a traditional portfolio view.',
  story: 'I like Pokémon and wanted to make a little RPG town of my own. I used React for the portfolio and Phaser for the parts where you can walk around and talk to people.',
  tags: ['React', 'TypeScript', 'Phaser', 'Vite'],
}

export const officeExperience = {
  it: {
    title: 'IT Support Technician',
    organization: 'University Laboratory School',
    dates: 'September 2026 – Present',
    detail: 'I support users and maintain workstations across Windows, macOS, and ChromeOS at University Laboratory School.',
    contributions: [
      'Troubleshoot hardware, software, and network issues.',
      'Set up workstations, manage user accounts, troubleshoot Active Directory connections, and deploy software.',
      'Run hardware diagnostics, maintain systems, and work with hardware components.',
    ],
    tags: ['Windows', 'macOS', 'ChromeOS', 'Active Directory', 'Hardware diagnostics', 'Software deployment'],
  },
  racing: {
    title: 'Data Analytics Extern',
    organization: 'NASCAR – NY Racing Team',
    dates: 'August 2026 – October 2026',
    detail: 'I used Python to evaluate sponsorship performance and help identify revenue opportunities during a remote externship.',
    contributions: [
      'Evaluated sponsorship performance using return on investment (ROI) and key performance indicators (KPIs).',
      'Analyzed business data for revenue opportunities and used the results to make recommendations.',
    ],
    tags: ['Python', 'Business data analysis', 'Sponsorship ROI', 'KPI analysis'],
  },
} satisfies Record<string, Entry>

export type OfficeExperienceId = keyof typeof officeExperience

export const sections: Record<SectionId, Section> = {
  about: {
    label: 'About Me',
    entries: [
      { title: 'Introduction', detail: introduction },
      education,
      { title: 'Career interests', detail: 'Software engineering, full-stack development, backend engineering, cloud infrastructure, and artificial intelligence and machine learning.' },
      { title: 'Career goals', detail: 'I want to build software people use and can count on.' },
      { title: 'Availability', detail: 'I’m looking for a paid software engineering internship for summer 2027. I’m available May 10–August 13 and open to remote work or relocating.' },
    ],
  },
  projects: {
    label: 'Projects',
    entries: [
      ...Object.values(labProjects),
      originsProject,
    ],
  },
  experience: {
    label: 'Experience',
    entries: Object.values(officeExperience),
  },
  education: {
    label: 'Education & Skills',
    entries: [education, coursework, ...technicalSkills, learning],
  },
  contact: { label: 'Contact', entries: [] },
}
