export const PERSONAL = {
  name: 'Jakub Helinski',
  role: 'CS Student // Cybersecurity',
  location: 'Krosno, Poland',
  email: 'contact@jakubhelinski.com',
  website: 'jakubhelinski.com',
  github: 'https://github.com/helinskij',
  tryhackme: {
    username: 'kubah',
    stat: 'Top 8% globally · 75+ rooms completed',
    badgeUrl:
      'https://tryhackme.com/api/v2/badges/public-profile?userPublicId=4983279',
  },
  formspree: 'https://formspree.io/f/mnnqgyyn',
  bio: `I'm a computer science student and help desk technician with a passion for coding and cybersecurity. Between coursework and work, I'm constantly building, learning, and pushing the limits of what I can create. My goal is to grow into a professional programmer or cybersecurity specialist — someone who builds things that matter and protects systems that need it.`,
}

export const SKILLS = {
  proficient: ['HTML', 'CSS', 'JavaScript', 'Java', 'Python'],
  familiar: ['PHP', 'MySQL', 'C++', 'C', 'C#', 'PowerShell', 'SQL', 'Git'],
  languages: ['Polish — native', 'English — C1'],
  focus: [
    'Cybersecurity (SOC / defensive)',
    'Web Development',
    'Linux',
    'Networking',
    'Active Directory',
    'Azure',
  ],
  certsInProgress: [
    'Google Cybersecurity Certificate (Coursera)',
    'TryHackMe SOC Level 1 path',
  ],
}

export const EDUCATION = [
  {
    period: '2026 — 2028',
    school: 'University of Colorado Denver',
    degree: 'BS Cybersecurity — in progress, expected May 2028',
  },
  {
    period: '2023 — 2025',
    school: 'Massasoit Community College',
    degree: 'AS Computer Science',
  },
  {
    period: '2017 — 2021',
    school: 'Zespół Szkół Elektrycznych i Ogólnokształcących, Krosno',
    degree: 'IT Technician — vocational diploma',
  },
]

export const EXPERIENCE = [
  {
    title: 'Service Desk Student Assistant',
    org: 'University of Colorado Denver | Anschutz Medical Campus',
    place: 'Denver, CO, USA',
    period: '03/2026 — Present',
    current: true,
    bullets: [
      'Providing account and software support for a 15,000+ user community across the Denver and Anschutz campuses',
      'Managing accounts and access in Active Directory, Azure Entra (OIM), CISCO Finesse and DUO MFA',
      'Handling sensitive data in line with HIPAA/FERPA security procedures',
    ],
    tags: ['IT Support', 'Active Directory', 'Azure Entra', 'TeamDynamix', 'Cherwell', 'DUO', 'Finesse', 'OIM'],
  },
  {
    title: 'ITS Help Desk Technician',
    org: 'Massasoit Community College',
    place: 'Brockton, MA, USA',
    period: '08/2024 — 12/2025',
    bullets: [
      'Provided IT support to a ~8,000-user environment of students, faculty and staff',
      'Imaged and configured Windows/macOS devices for classroom and faculty use',
      'Used enterprise tools including Microsoft Azure, Active Directory, TeamDynamix and Argos',
    ],
    tags: ['Azure', 'Active Directory', 'TeamDynamix', 'Argos'],
  },
  {
    title: 'Intern',
    org: 'Tax Office (Urzad Skarbowy w Krosnie)',
    place: 'Krosno, Poland',
    period: '02/2023 — 08/2023',
    bullets: [
      'Streamlined office processes for improved efficiency and time management through regular organization and filing',
    ],
    tags: ['Office Administration', 'Process Improvement'],
  },
  {
    title: 'Intern',
    org: 'Mikrotech',
    place: 'Krosno, Poland',
    period: '09/2018 — 05/2019',
    bullets: [
      'Gained hands-on experience in various software programs, increasing proficiency and expanding technical skill set',
    ],
    tags: ['Technical Support', 'Software Proficiency'],
  },
]

export const PROJECTS = [
  {
    name: 'Law Firm Website',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Professional website built from scratch for a Polish law firm (Kancelaria Adwokacka Jacek Helinski). Includes SEO, Schema.org structured data, GDPR cookie consent, contact form, sitemap.',
    link: 'http://www.krosnoadwokat.pl',
    status: 'LIVE',
  },
  {
    name: 'SOC L1 Analyst Simulator',
    tech: ['React', 'Vite', 'CSS'],
    desc: 'A browser game where you are a newly hired SOC Analyst, doing alert triage trying not to get fired.',
    link: 'https://helinskij.github.io/SOC-Analyst-Simulator/',
    status: 'LIVE',
  },
  {
    name: 'Paper Soccer',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Browser-based multiplayer Paper Soccer game built from scratch in plain HTML/CSS/JS, with a live server to play against other people. Playable right here — open soccer.exe on the desktop.',
    link: 'https://helinskij.github.io/paper_football/',
    status: 'LIVE',
  },
  {
    name: 'Portfolio Website',
    tech: ['React', 'Vite', 'Tailwind'],
    desc: 'The cyberpunk OS you are looking at right now. Boot sequence, draggable windows, terminal, playable snake — all custom built.',
    status: 'LIVE',
  },
  {
    name: 'Bank Management System',
    tech: ['Java'],
    desc: 'Java OOP project simulating banking — account creation, deposits, withdrawals, balance checks.',
    link: 'https://github.com/helinskij/bank-management-system',
    status: 'REPO',
  },
  {
    name: 'Snake Game',
    tech: ['Python'],
    desc: 'Classic Snake game recreated in Python. (A playable web remake ships inside this OS — check snake.exe on the desktop.)',
    link: 'https://github.com/helinskij/snake_game',
    status: 'REPO',
  },
  {
    name: 'Crossy Road',
    tech: ['Python'],
    desc: 'Crossy Road-inspired game built in Python.',
    link: 'https://github.com/helinskij/cross_the_road',
    status: 'REPO',
  },
  {
    name: 'Pong Game',
    tech: ['Python'],
    desc: 'Classic Pong game built in Python.',
    link: 'https://github.com/helinskij/pong_game',
    status: 'REPO',
  },
  {
    name: 'Console BlackJack',
    tech: ['Python'],
    desc: 'Console-based Blackjack game with deposit system and betting logic.',
    link: 'https://github.com/helinskij/console_blackjack_with_deposit',
    status: 'REPO',
  },
  {
    name: 'To-Do App',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Simple task manager built with vanilla JavaScript.',
    link: 'https://github.com/helinskij/To-Do-app',
    status: 'REPO',
  },
  {
    name: 'Calculator App',
    tech: ['HTML', 'CSS', 'JavaScript'],
    desc: 'Fully functional calculator with keyboard support.',
    link: 'https://github.com/helinskij/Calculator',
    status: 'REPO',
  },
]

export const RESUMES = [
  { label: 'ENGLISH', file: '/resume_en.pdf', lang: 'EN' },
  { label: 'POLSKI', file: '/resume_pl.pdf', lang: 'PL' },
]
