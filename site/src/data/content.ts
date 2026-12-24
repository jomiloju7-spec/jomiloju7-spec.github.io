// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH FOR SITE CONTENT
// ---------------------------------------------------------------------------
// The page draws itself from this file. To add an achievement, add one entry
// to the right list: the layout and the pipe adjust on their own.
// The README explains the fields for each kind of entry.
//
// In headings and intros, {count} becomes the number of entries in words.
// ---------------------------------------------------------------------------

export type Logo = { src: string; width: number; height: number; alt: string };

/** Drawings the pipe can pass through. Leave `art` out for a plain pipe with a gauge. */
export type Art = 'filter' | 'pen' | 'camera' | 'step' | 'venturi';

/** Pictures available for a project's inspection windows. */
export type StageIcon = 'lock' | 'bars' | 'branch' | 'gauge';

export type Experience = {
  headline: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  logo?: Logo;
  art?: Art;
  /** Small label above the `filter` drawing. */
  artLabel?: string;
};

export type LabEntry = { title: string; summary: string; art?: Art };

export type Tag = { name: string; issuer: string; year: string; logo?: Logo };

export type Project = {
  slug: string;
  title: string;
  headline: string;
  description: string;
  year: string;
  tech: string[];
  link?: { label: string; href: string };
  /** Optional steps, drawn as inspection windows on the pipe. */
  stages?: { name: string; does: string; icon?: StageIcon }[];
};

export type SkillGroup = { group: string; items: string[] };

export type Membership = { org: string; detail: string; logo?: Logo };

const logo = (file: string, width: number, height: number, alt: string): Logo => ({
  src: `/logos/${file}-logo.png`,
  width,
  height,
  alt,
});

export const logos = {
  aiche: logo('aiche', 300, 300, 'AIChE'),
  alx: logo('alx', 326, 326, 'ALX'),
  cisco: logo('cisco', 300, 300, 'Cisco'),
  cnn: logo('cnn', 512, 512, 'CNN'),
  cowrywise: logo('cowrywise', 403, 75, 'Cowrywise'),
  micro1: logo('micro1', 226, 47, 'Micro1'),
  nestle: logo('nestle', 318, 298, 'Nestlé'),
  nsche: logo('nsche', 948, 948, 'NSChE'),
  tid: logo('tid', 214, 73, 'The Industry Discourse'),
  udacity: logo('udacity', 195, 194, 'Udacity'),
  unilag: logo('unilag', 403, 395, 'University of Lagos'),
  usaii: logo('usaii', 242, 42, 'USAII'),
  zetaris: logo('zetaris', 218, 274, 'Zetaris'),
};

export const siteUrl = 'https://jomiloju7-spec.github.io';

export const profile = {
  name: 'Oluwajomiloju Dare-Esan',
  location: 'Lagos, Nigeria',
  email: 'jomilojudareesan7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jomidareesan',
  github: 'https://github.com/jomiloju7-spec',
  resumeUrl: '/resume.pdf',
  description:
    'Portfolio of Oluwajomiloju Dare-Esan, a chemical engineering undergraduate at the University of Lagos focused on environmental engineering and cleaner industry.',
};

export const nav = [
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
];

export const hero = {
  // The middle part is drawn inside a cloud.
  intro: {
    before:
      'Chemical engineering undergraduate at the University of Lagos, focused on environmental engineering and',
    cloud: 'cleaner industry,',
    after: 'from choosing materials to tuning the process.',
  },
  wheelHint: 'Turn the red wheel and the line opens',
  badges: [
    { lines: ['CNN Academy', 'Fellow ’25'], logo: logos.cnn },
    { lines: ['Graduating', '2028'], logo: logos.unilag },
  ],
};

export const experience: Experience[] = [
  {
    headline: 'Over 10,800 people applied. I made it through the filter.',
    role: 'Voices From the South Fellow',
    org: 'CNN',
    period: 'June to November 2025',
    summary:
      'A three-month journalism fellowship drawing applicants from 129 countries. At the CNN Academy Hub I studied storytelling, ethics, breaking news and field reporting, then applied them to fact-driven environmental reporting.',
    logo: logos.cnn,
    art: 'filter',
    artLabel: 'Over 10,800 applicants',
  },
  {
    headline: 'At work, the pipe is a pen',
    role: 'Head of Design',
    org: 'Protean Designs',
    period: 'January 2023 to now',
    summary:
      'I lead graphic design for the studio: brand identity and marketing for clients, plus social media graphics and digital content.',
    art: 'pen',
  },
  {
    headline: 'Then it picked up a camera',
    role: 'Media volunteer',
    org: 'The Industry Discourse (TID 5.0)',
    period: 'July 2026',
    summary:
      'Photography, video and social posts, with live coverage during sessions and promotion for the event.',
    logo: logos.tid,
    art: 'camera',
  },
];

export const lab: { heading: string; entries: LabEntry[] } = {
  heading: '{count} rigs I’ve measured and explained',
  entries: [
    {
      title: 'How fast does a thermometer catch up?',
      summary:
        'I moved a mercury thermometer between air and a hot bath, derived the first-order equation, and found the time constants for heating and cooling. Presented at UNILAG, 2026.',
      art: 'step',
    },
    {
      title: 'Three ways to measure flow',
      summary:
        'I compared a venturi meter, an orifice plate and a rotameter using the continuity and Bernoulli equations, then calibrated the rotameter against a weigh tank. Presented at UNILAG, 2026.',
      art: 'venturi',
    },
  ],
};

export const projects: Project[] = [
  {
    slug: 'repo-audit',
    title: 'Repo Audit',
    headline: 'Repo Audit inspects code like a pipeline',
    description:
      'A Python tool that runs on your own machine and audits a repository’s health for technical due diligence. The checks run as a LangGraph workflow. Built in 2026 with LangChain and Google Gemini.',
    year: '2026',
    tech: ['Python', 'LangChain', 'LangGraph', 'Google Gemini', 'GitPython', 'Radon', 'Bandit'],
    link: { label: 'See it on GitHub', href: 'https://github.com/jomiloju7-spec/RepoAudit---Micro1-Hackathon' },
    stages: [
      { name: 'Bandit', does: 'looks for security flaws', icon: 'lock' },
      { name: 'Radon', does: 'measures complexity', icon: 'bars' },
      { name: 'GitPython', does: 'reads the history', icon: 'branch' },
    ],
  },
];

export const skills: { heading: string; intro: string; groups: SkillGroup[] } = {
  heading: '{count} lines I can open',
  intro: 'From process simulation and AI agent workflows to audio and video processing.',
  groups: [
    { group: 'Engineering and simulation', items: ['Aspen Plus', 'RTsim', 'MATLAB'] },
    {
      group: 'AI and machine learning',
      items: ['LangChain', 'LangGraph', 'Google Gemini API', 'prompt engineering', 'AI agent workflows', 'AWS AI Practitioner', 'AWS AI services'],
    },
    { group: 'Programming', items: ['Python', 'JavaScript', 'HTML/CSS', 'JSON', 'React Native'] },
    { group: 'Data analytics', items: ['Excel', 'SQL', 'R', 'Tableau'] },
    { group: 'Tools and platforms', items: ['Flask', 'Git/GitHub', 'APIs', 'command line', 'Canva', 'Strapi'] },
    { group: 'Databases', items: ['Microsoft Access', 'Excel', 'Google Sheets'] },
    {
      group: 'Project management',
      items: ['Microsoft Office', 'Google Workspace', 'Confluence', 'Asana', 'Slack', 'Monday.com'],
    },
    { group: 'Media processing', items: ['Audacity', 'HandBrake', 'SilverFast'] },
  ],
};

export const certifications: { heading: string; intro: string; entries: Tag[] } = {
  heading: 'Tested and tagged',
  intro: '{count} certifications and training programmes, from process safety to cybersecurity.',
  entries: [
    { name: 'Cybersecurity Defense Analyst Pathway Exam', issuer: 'Cisco', year: '2026', logo: logos.cisco },
    { name: 'AWS AI Practitioner Challenge', issuer: 'Udacity', year: '2026', logo: logos.udacity },
    { name: 'SAChE Process Safety Fundamentals', issuer: 'AIChE', year: '2026', logo: logos.aiche },
    { name: 'Voices From the South Fellowship', issuer: 'CNN', year: '2025', logo: logos.cnn },
    { name: 'Food Product Development Training', issuer: 'Nestlé', year: '2025', logo: logos.nestle },
    { name: 'Solution Creation Training', issuer: 'Nestlé', year: '2025', logo: logos.nestle },
    { name: 'Data Analytics Essentials', issuer: 'Cisco', year: '2024', logo: logos.cisco },
    { name: 'Virtual Assistant Course', issuer: 'ALX', year: '2024', logo: logos.alx },
  ],
};

export const hackathons: { heading: string; intro: string; entries: Tag[] } = {
  heading: 'Hackathons',
  intro: '{count} AI and engineering challenges entered in 2026, including one finalist place.',
  entries: [
    { name: 'Finalist, Graduate Track', issuer: 'USAII Global AI Hackathon', year: '2026', logo: logos.usaii },
    {
      name: 'Certified AI Data Harness Solution Developer',
      issuer: 'Zetaris Open Agent Hackathon',
      year: '2026',
      logo: logos.zetaris,
    },
    { name: 'Frontier Engineering Challenge', issuer: 'Micro1 hackathon', year: '2026', logo: logos.micro1 },
  ],
};

export const about = {
  heading: 'A closer look inside',
  entries: [
    {
      q: 'Why chemical engineering?',
      a: 'I want to use engineering to cut environmental impact and move production towards cleaner systems.',
    },
    {
      q: 'What was the CNN fellowship like?',
      a: 'A small cohort and three months of storytelling, ethics and field reporting. I brought the same care for facts that guides my engineering work.',
    },
    { q: 'What do you do outside coursework?', a: 'Research, creative projects and journalism.' },
  ],
};

export const education = {
  heading: 'My degree, filled to today',
  degree: 'BSc Chemical Engineering, University of Lagos',
  // Year and month. The gauge fills between these two to the visitor's date.
  start: '2023-09',
  end: '2028-08',
  logo: logos.unilag,
};

export const memberships: Membership[] = [
  { org: 'AIChE, UNILAG chapter', detail: 'Member since 2023 and class representative', logo: logos.aiche },
  { org: 'NSChE, UNILAG chapter', detail: 'Member since 2023', logo: logos.nsche },
  { org: 'Cowrywise', detail: 'Ambassador since 2025', logo: logos.cowrywise },
];

export const contact = {
  heading: 'Let’s talk',
  blurb: 'Have a role, project or question in mind? Turn the wheel, or use the button. Both reach me directly.',
};

export const titleBlock = [
  ['Drawn by', profile.name],
  ['Location', profile.location],
  ['Checked by', 'You, just now'],
  ['Scale', 'Not to scale'],
];
