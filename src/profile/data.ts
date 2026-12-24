/**
 * Curated Careeroo export for the portfolio desktop.
 * Source: local Careeroo MCP (list_records + get_record), Dec 2026.
 */

export type Period = { start: string; end?: string | null };

export type WorkItem = {
  id: string;
  title: string;
  organization: string;
  category?: string;
  location?: string;
  period: Period;
  description: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  category?: string;
  organization?: string;
  project_type: 'professional' | 'personal' | 'academic';
  link?: { label: string; href: string };
  status?: 'On hold' | 'In development';
  period: Period;
  description: string;
};

export type LearningItem = {
  id: string;
  title: string;
  organization: string;
  category?: string;
  period: Period;
  description: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const profile = {
  id: 'elias-hietanen',
  name: 'Elias Hietanen',
  role: 'Full-stack software engineer',
  location: 'Toulouse, France',
  host: 'elias@revontulet',
  summary:
    'Full-stack software engineer, founder and owner of Dynamo Solutions. Product engineering and software architecture across mobile and web — from client requirements to deployment.',
  links: {
    github: 'https://github.com/Dynamocodes',
    linkedin: 'https://www.linkedin.com/in/elias-hietanen/',
    email: 'mailto:hietanenelias@gmail.com',
  },
  languages: [
    { name: 'French', level: 'Native' },
    { name: 'English', level: 'C1' },
    { name: 'Finnish', level: 'C1' },
    { name: 'Spanish', level: 'B2' },
  ],
} as const;

export const work: WorkItem[] = [
  {
    id: 'exp-dynamo',
    title: 'Full-Stack Software Engineer',
    organization: 'Dynamo Solutions',
    category: 'Founder and owner · Freelance',
    location: 'Toulouse, France',
    period: { start: '2024-04', end: null },
    description:
      'Founder and owner. Product engineering and architecture for mobile and web products in social gaming, wellbeing, events and accounting.',
  },
  {
    id: 'exp-mvision',
    title: 'Full-Stack Software Engineer',
    organization: 'MVision AI',
    location: 'Helsinki, Finland',
    period: { start: '2023-11', end: '2024-04' },
    description: 'Health-tech product team on Contour+, an AI radiotherapy application.',
  },
  {
    id: 'exp-capgemini',
    title: 'Software Engineer Apprentice',
    organization: 'Capgemini',
    category: 'Apprenticeship',
    location: 'Toulouse, France',
    period: { start: '2020-10', end: '2023-10' },
    description:
      'Three-year Java apprenticeship on Galileo mission-control software — development, validation and integration.',
  },
  {
    id: 'exp-ica',
    title: 'PHP/SQL Developer',
    organization: 'Institut Clément Ader (ICA) CNRS UMR 5312',
    location: 'Toulouse, France',
    period: { start: '2020-05', end: '2020-07' },
    description: 'Automated access requests for the institute’s restricted research area (ZRR).',
  },
  {
    id: 'exp-cril',
    title: 'English Tutor',
    organization: 'CRIL',
    location: 'Toulouse, Occitanie, France',
    period: { start: '2019-02', end: '2020-04' },
    description: 'Taught English to students in higher education.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'project-cockpit',
    title: 'Cockpit',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2026-07' },
    description: 'An accounting workspace that brings together mail, calendars, client records, Pennylane, HubSpot and an AI assistant.',
  },
  {
    id: 'project-vito',
    title: 'Vito',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2025-06', end: '2025-06' },
    description: 'Chess and backgammon players can find opponents and venues, record scores with board photos, follow Elo ratings, chat and share match recaps.',
  },
  {
    id: 'project-zilu',
    title: 'Zilu',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2025-11', end: '2026-01' },
    description: 'An accountability app with live photo challenges, AI verification, leagues, leaderboards, stakes and forfeits.',
  },
  {
    id: 'project-beeven',
    title: 'Beeven',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2026-02', end: '2026-04' },
    description: 'Student event discovery on iOS — sharing, payments, QR codes and organizer alerts.',
  },
  {
    id: 'project-mypsybot',
    title: 'MyPsyBot',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2025-07', end: '2025-09' },
    description: 'Contributed to an AI wellbeing companion with conversations, daily reminders, habit tracking and configurable assistant profiles.',
  },
  {
    id: 'project-contour',
    title: 'Contour+',
    category: 'Health-tech SaaS',
    organization: 'MVision AI',
    project_type: 'professional',
    period: { start: '2023-11', end: '2024-04' },
    description: 'AI auto-contouring for radiotherapy — UI and UX improvements.',
  },
  {
    id: 'project-galileo',
    title: 'Galileo MUCF',
    category: 'Aerospace software',
    organization: 'Capgemini',
    project_type: 'professional',
    period: { start: '2020-10', end: '2023-10' },
    description: 'Contributed to the Mission Uplink Control Facility, ground software for monitoring and scheduling the distribution of Galileo navigation data.',
  },
  {
    id: 'project-careeroo',
    title: 'Careeroo',
    category: 'Career management',
    project_type: 'personal',
    period: { start: '2026-12-16', end: null },
    description: 'A local career archive for building CVs. Linked YAML records connect roles, projects, skills and achievements to their sources.',
  },
  {
    id: 'project-revontulet',
    title: 'Revontulet',
    category: 'Interactive 3D graphics',
    project_type: 'personal',
    period: { start: '2026-11', end: null },
    description: 'Low-poly Lapland night in Three.js — this page.',
  },
  {
    id: 'project-troubat',
    title: 'Troubat interactive 3D climbing topo',
    status: 'In development',
    project_type: 'personal',
    period: { start: '2026-11-10', end: null },
    description: 'Developing an interactive guide to climbing routes in Troubat, in the Pyrenees. The plan is to reconstruct the cliffs from drone photos in RealityScan and display a simplified 3D model in Three.js.',
  },
  {
    id: 'project-portfolio',
    title: 'Dynamo Solutions portfolio',
    category: 'Portfolio website',
    organization: 'Dynamo Solutions',
    project_type: 'personal',
    period: { start: '2026-04', end: '2026-09' },
    description: 'Built a bilingual website in React and TypeScript to present Dynamo Solutions.',
  },
  {
    id: 'project-chartly',
    title: 'Chartly',
    category: 'Data visualization',
    status: 'On hold',
    project_type: 'personal',
    period: { start: '2025-05', end: null },
    description: 'A visual editor for Chart.js. Edit datasets, axes and styling alongside a live chart preview without writing JavaScript.',
  },
  {
    id: 'project-rasputin-tribute',
    title: 'Breaking Bad – RASPUTIN fan edit',
    link: { label: 'Watch the edit on YouTube', href: 'https://www.youtube.com/watch?v=DiV_Ybt8O84' },
    category: 'Video editing',
    project_type: 'personal',
    period: { start: '2023-03', end: '2023-07-31' },
    description: 'Edited a Breaking Bad tribute in DaVinci Resolve and published it on the Dynamo YouTube channel on 31 July 2023.',
  },
  {
    id: 'project-typ',
    title: 'Typ',
    category: 'Typing practice',
    organization: 'University of Helsinki',
    project_type: 'academic',
    period: { start: '2023-01', end: '2023-04' },
    description: 'Built a timed typing practice app as a solo university project. It gives immediate feedback on each character and analyzes performance after every session.',
  },
  {
    id: 'project-uhc',
    title: 'UHC Run Revamped',
    category: 'Team Hedy',
    project_type: 'personal',
    period: { start: '2021-02', end: '2021-04' },
    description: 'Co-developed a Java multiplayer plugin for Spigot 1.8.8 with Hedip. It handles match settings, team selection, spectator mode and the flow of each match.',
  },
];

export function newestProjectFirst(a: ProjectItem, b: ProjectItem) {
  return b.period.start.localeCompare(a.period.start);
}

export const learning: LearningItem[] = [
  {
    id: 'edu-enseeiht',
    title: 'Diplôme d’ingénieur en Systèmes Logiciels et Réseaux',
    organization: 'ENSEEIHT — Toulouse INP',
    category: 'Engineering degree',
    period: { start: '2020-09', end: '2023-09' },
    description: 'Software and network engineering (master’s-level French engineering diploma).',
  },
  {
    id: 'edu-helsinki',
    title: 'Computer science — Erasmus exchange',
    organization: 'University of Helsinki',
    category: 'Exchange semester',
    period: { start: '2022-09', end: '2023-02' },
    description: 'Studied computer science and cybersecurity at master’s level during an Erasmus semester.',
  },
  {
    id: 'edu-iut',
    title: 'DUT Informatique',
    organization: 'IUT Toulouse Rangueil',
    category: 'University diploma',
    period: { start: '2018-09', end: '2020-06' },
    description: 'University technology diploma in computer science.',
  },
  {
    id: 'edu-bellevue',
    title: 'CPGE MPSI',
    organization: 'Lycée de Bellevue',
    category: 'Preparatory studies',
    period: { start: '2017-09', end: '2018-06' },
    description: 'Preparatory programme in mathematics, physics and engineering sciences.',
  },
];

/** Highlight stack for the neofetch / skills panes — not the full 78-skill archive. */
export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Java', 'Python', 'GLSL', 'SQL'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'React Native', 'Next.js', 'Three.js', 'Tailwind CSS', 'Expo'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'PostgreSQL', 'GraphQL', 'Firebase', 'Supabase', 'Hono'],
  },
  {
    category: 'Delivery',
    skills: ['Software architecture', 'Product engineering', 'Docker', 'CI/CD', 'Git', 'Linux'],
  },
];

export const hobbies = ['Climbing', 'Calisthenics', 'Video editing', 'Cybersecurity', 'Open source'];

export function formatPeriod(period: Period): string {
  const start = formatMonth(period.start);
  if (period.end === null || period.end === undefined) return `${start} — present`;
  if (!period.end || period.end === period.start) return start;
  return `${start} — ${formatMonth(period.end)}`;
}

export function formatMonth(value: string): string {
  if (/^\d{4}$/.test(value)) return value;
  const [y, m] = value.split('-');
  if (!m) return y;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const idx = Number(m) - 1;
  return months[idx] ? `${months[idx]} ${y}` : value;
}
