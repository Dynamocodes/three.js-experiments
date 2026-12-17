/**
 * Curated Careeroo export for the portfolio desktop.
 * Source: local Careeroo MCP (get_overview + list_records), Dec 2026.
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
    organization: 'Institut Clément Ader (CNRS)',
    location: 'Toulouse, France',
    period: { start: '2020-05', end: '2020-07' },
    description: 'Automated access requests for the institute’s restricted research area (ZRR).',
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
    description: 'Accounting workspace: mail, calendar, Pennylane, HubSpot and an AI assistant.',
  },
  {
    id: 'project-vito',
    title: 'Vito',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2025-06' },
    description: 'Social app for chess and backgammon — opponents, venues, Elo, chat and match recaps.',
  },
  {
    id: 'project-zilu',
    title: 'Zilu',
    category: 'Client project',
    organization: 'Dynamo Solutions',
    project_type: 'professional',
    period: { start: '2025-11', end: '2026-01' },
    description: 'Accountability app with live photo challenges, AI verification, leagues and stakes.',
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
    description: 'AI wellbeing companion with conversations, habits and configurable assistant profiles.',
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
    description: 'Mission Uplink Control Facility — ground software for Galileo navigation data.',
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
    title: 'Troubat climbing topo',
    category: 'In development',
    project_type: 'personal',
    period: { start: '2026-11', end: null },
    description: 'Interactive 3D climbing topo for Troubat, from drone capture to Three.js.',
  },
];

export const learning: LearningItem[] = [
  {
    id: 'edu-enseeiht',
    title: 'Diplôme d’ingénieur — Systèmes Logiciels et Réseaux',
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
    description: 'Master’s-level CS including cybersecurity. Exchange, not an additional degree.',
  },
  {
    id: 'edu-iut',
    title: 'DUT Informatique',
    organization: 'IUT Toulouse Rangueil',
    category: 'University diploma',
    period: { start: '2018-09', end: '2020-06' },
    description: 'University technology diploma in computer science.',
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
  if (!period.end) return start;
  return `${start} — ${formatMonth(period.end)}`;
}

function formatMonth(value: string): string {
  if (/^\d{4}$/.test(value)) return value;
  const [y, m] = value.split('-');
  if (!m) return y;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const idx = Number(m) - 1;
  return months[idx] ? `${months[idx]} ${y}` : value;
}
