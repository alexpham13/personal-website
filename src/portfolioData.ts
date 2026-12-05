export const sectionIds = ['about', 'projects', 'experience', 'education', 'achievements', 'contact'] as const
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
  instagram: 'https://www.instagram.com/alrxpham/',
  resumeUrl: `${import.meta.env.BASE_URL}assets/Alex-Pham-Resume.pdf`,
}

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
  detail: 'My coursework includes object-oriented programming and calculus as part of my computer science studies.',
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
    story: 'I built InternTrack AI to keep internship applications together instead of spreading them across tabs and notes. The project gave me a chance to build and deploy the whole stack.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'Nginx'],
    link: { label: 'Live Demo', href: 'https://interntrack-ai.com' },
  },
  mixer: {
    repository: 'https://github.com/alexpham13/Volume-Mixer',
    title: 'macOS Volume Mixer',
    detail: 'A macOS utility for adjusting the volume of individual applications, built with SwiftUI and Core Audio.',
    story: 'I wanted a way to turn down one app without changing the volume for everything else. That idea turned into a macOS mixer with per-app volume controls.',
    tags: ['SwiftUI', 'Core Audio'],
  },
  clipboard: {
    repository: 'https://github.com/alexpham13/mac-clipboard-history',
    title: 'Clipboard History',
    detail: 'A macOS clipboard manager that keeps a persistent history of copied text and images.',
    story: 'I built a small Mac utility for the moment when I copy something new and realize I still need what was on the clipboard before. It keeps a history of text and images.',
    tags: ['macOS', 'Persistent storage'],
  },
  mnist: {
    repository: 'https://github.com/alexpham13/mnist-digit-classifier',
    title: 'MNIST Digit Classifier',
    detail: 'A Python machine learning project that uses MNIST and lets users try handwritten-digit recognition interactively.',
    story: 'I used MNIST to learn how a model recognizes handwritten digits. Trying my own drawings made it much easier to see where the model got things right and where it struggled.',
    tags: ['Python', 'Machine learning', 'MNIST'],
  },
  mathlens: {
    title: 'MathLens',
    detail: 'An experimental tool that combines computer vision, OCR, and symbolic computation to read and solve math in real time.',
    story: 'I wanted to see if a camera could read a math problem and pass it to a solver in real time. MathLens is my experiment in getting those pieces to work together.',
    tags: ['Computer vision', 'OCR', 'Symbolic computation'],
  },
  agar: {
    repository: 'https://github.com/alexpham13/agar-clone',
    title: 'Agar.io Clone',
    detail: 'A browser-based recreation of Agar.io.',
    story: 'I built this browser project to explore how an arena feels when the main mechanic is as simple as moving around and growing.',
    tags: ['Browser game'],
  },
}

export type LabProjectId = 'interntrack' | 'mixer' | 'clipboard' | 'mnist' | 'mathlens' | 'agar'

export const originsProject: LabProject = {
  title: 'Origins',
  detail: 'A Pokémon-inspired personal portfolio with an explorable RPG town and a traditional portfolio view.',
  story: 'I built Origins to share my projects in a little RPG town. I wanted exploring my work to feel as personal as walking into a place I’d made myself.',
  tags: ['React', 'TypeScript', 'Phaser', 'Vite'],
}

export const officeExperience = {
  it: {
    title: 'IT Support Technician',
    organization: 'University Laboratory School',
    dates: 'September 2026 – Present',
    detail: 'I support users and maintain workstations across Windows, macOS, and ChromeOS at University Laboratory School.',
    contributions: [
      'Diagnose and resolve hardware, software, and network connectivity issues.',
      'Configure workstations, manage user accounts, troubleshoot Active Directory domain connectivity, and deploy enterprise software.',
      'Perform hardware diagnostics, system maintenance, and component management to keep the IT environment reliable.',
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
      'Analyzed business datasets to identify revenue opportunities and developed data-driven recommendations for strategic decisions.',
    ],
    tags: ['Python', 'Business data analysis', 'Sponsorship ROI', 'KPI analysis'],
  },
} satisfies Record<string, Entry>

export type OfficeExperienceId = keyof typeof officeExperience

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
  achievements: {
    label: 'Achievements',
    entries: [{ title: 'Accomplishments and certifications', detail: 'Confirmed accomplishments and credentials will be listed here.', pending: true }],
  },
  contact: { label: 'Contact', entries: [] },
}
