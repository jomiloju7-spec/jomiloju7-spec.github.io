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

/** Drawings the pipe can pass through. `energy` and `filter` are large and get a section to themselves. Leave `art` out for a plain pipe with a gauge. */
export type Art = 'energy' | 'filter' | 'pen' | 'camera' | 'step' | 'venturi';

/** Pictures available for a project's inspection windows. */
export type StageIcon = 'lock' | 'bars' | 'branch' | 'gauge';

export type Experience = {
  /** Shown as the heading, so keep it plain: "Head of Design". */
  role: string;
  org: string;
  period: string;
  summary: string;
  /** A second paragraph, for longer entries. */
  more?: string;
  logo?: Logo;
  art?: Art;
  /** Small label above the `energy` and `filter` drawings. */
  artLabel?: string;
  /** Engineering roles come before the laboratory work; the rest come after it. */
  engineering?: boolean;
};

export type LabEntry = {
  /** The formal title, as on the CV. */
  title: string;
  date: string;
  /** What the experiment asks, in words anyone can follow. */
  question: string;
  did: string;
  matters: string;
  /** Optional measured results, for example "Time constant while heating: … s". */
  result?: string;
  art?: Art;
};

export type Tag = { name: string; issuer: string; year: string; logo?: Logo };

export type Project = {
  slug: string;
  title: string;
  /** Shown before the title, for example "Personal project". */
  kind: string;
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
  unoCinco: logo('uno-cinco', 200, 200, 'Uno Punto Cinco'),
  unilag: logo('unilag', 403, 395, 'University of Lagos'),
  usaii: logo('usaii', 242, 42, 'USAII'),
  zetaris: logo('zetaris', 218, 274, 'Zetaris'),
};

export const siteUrl = 'https://jomiloju7-spec.github.io';

export const profile = {
  name: 'Oluwajomiloju Dare-Esan',
  location: 'Nigeria',
  email: 'jomilojudareesan7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jomidareesan',
  github: 'https://github.com/jomiloju7-spec',
  resumeUrl: '/resume.pdf',
  description:
    'Chemical engineering student at the University of Lagos working on cleaner industry and the energy transition. Laboratory work, fellowships, projects and CV.',
};

export const nav = [
  { label: 'Experience', href: '/#experience' },
  { label: 'Laboratory', href: '/#laboratory' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Skills', href: '/#skills' },
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
];

export const hero: {
  intro: { before: string; cloud: string; after: string };
  wheelHint: string;
  badges: { lines: [string, string]; logo?: Logo }[];
} = {
  // The middle part is drawn inside a cloud.
  intro: {
    before: 'Chemical engineering undergraduate at the University of Lagos, focused on environmental engineering and',
    cloud: 'cleaner industry,',
    after: 'from choosing materials to tuning the process.',
  },
  wheelHint: 'Turn to see the work',
  // A badge without a logo gets a small wind turbine.
  badges: [
    { lines: ['Energy Transition', 'Fellow ’26'], logo: logos.unoCinco },
    { lines: ['CNN Academy', 'Fellow ’25'], logo: logos.cnn },
    { lines: ['Graduating', '2028'], logo: logos.unilag },
  ],
};

export const experience: Experience[] = [
  {
    role: 'Energy Transition Fellow',
    org: 'Energy Transition Academy for Latin America and the Caribbean (ATE LAC)',
    period: 'October to December 2026',
    summary:
      'Selected from over 3,500 applicants in more than 100 countries for a programme on moving from fossil fuels to clean energy. Analysed countries’ climate plans, known as Nationally Determined Contributions (NDCs), and the rules and funding that slow clean energy down or speed it up. Worked in a multidisciplinary team to assess ways of cutting carbon emissions by 2050.',
    more: 'Run by Uno Punto Cinco, a Chilean non-profit, and OLACDE, the region’s energy organisation, with the University of Chile.',
    logo: logos.unoCinco,
    art: 'energy',
    artLabel: 'Powered by wind and sun',
    engineering: true,
  },
  {
    role: 'CNN Journalism Fellow',
    org: 'Voices From the South, CNN Academy',
    period: 'June to November 2025',
    summary:
      'Selected from over 10,800 applicants in 129 countries for a three-month fellowship. Completed training in storytelling, ethics, breaking news and field reporting, and applied it to accurate, research-based environmental reporting.',
    logo: logos.cnn,
    art: 'filter',
    artLabel: 'Over 10,800 applicants',
  },
  {
    role: 'Head of Design',
    org: 'Protean Designs',
    period: 'January 2023 to now',
    summary:
      'Leads graphic design for the studio: brand identity and marketing for clients, plus social media graphics and digital content.',
    art: 'pen',
  },
  {
    role: 'Media Volunteer',
    org: 'The Industry Discourse (TID 5.0)',
    period: 'July 2026',
    summary:
      'Covered the event through photography and video, supported live social media coverage during sessions and helped produce promotional material.',
    logo: logos.tid,
    art: 'camera',
  },
];

export const lab: { heading: string; intro: string; entries: LabEntry[] } = {
  heading: 'Laboratory work',
  intro: '{count} experiments presented as chemical engineering laboratory coursework at the University of Lagos.',
  entries: [
    {
      title: 'Response of a First-Order System to a Step Change Input and Ramp Function',
      date: 'February 2026',
      question: 'When the temperature suddenly changes, how long does a thermometer take to catch up?',
      did: 'Tested how a mercury-in-glass thermometer responds to a sudden temperature change (a step input) by moving it from room air to a hot bath and back. Derived the first-order equation that governs the response and verified it by experiment. Extracted the time constant, the time taken to complete about 63% of the change, for both heating and cooling. Plotted the data against the theoretical curve and identified the main sources of error: transfer delay, human reaction time and uneven bath temperature.',
      matters: 'Plants are controlled using sensor readings. Knowing how far a sensor lags helps engineers react in time.',
      art: 'step',
    },
    {
      title: 'Flow Measuring Apparatus',
      date: 'July 2026',
      question: 'How do you measure how fast a liquid is flowing through a pipe?',
      did: 'Evaluated three industrial flow meters: a venturi meter, which narrows smoothly; an orifice plate, a plate with a hole in it; and a rotameter, a float that rises with the flow. Applied the continuity and Bernoulli equations to convert pressure drop into flow rate, then used the discharge coefficient to compare actual flow with theory. Calibrated the rotameter against a weigh tank and assessed the performance and energy efficiency of each meter.',
      matters: 'Accurate flow readings keep a process safe, its recipe right and its energy use low.',
      art: 'venturi',
    },
  ],
};

export const projects: Project[] = [
  {
    slug: 'repo-audit',
    title: 'Repo Audit',
    kind: 'Personal project',
    description:
      'A Python tool that gives a software project a health check, much like a routine inspection of a plant. Given a GitHub repository, it checks who maintains the code and how complicated it is, then an AI model scores the project out of 50 and lists the risks.',
    year: '2026',
    tech: ['Python', 'LangChain', 'LangGraph', 'Google Gemini', 'GitPython', 'Radon'],
    link: { label: 'See it on GitHub', href: 'https://github.com/jomiloju7-spec/RepoAudit---Micro1-Hackathon' },
    stages: [
      { name: 'GitPython', does: 'checks how many people maintain it', icon: 'branch' },
      { name: 'Radon', does: 'finds code that is too complicated', icon: 'bars' },
      { name: 'Google Gemini', does: 'scores it and lists the risks', icon: 'gauge' },
    ],
  },
];

export const skills: { heading: string; intro: string; groups: SkillGroup[] } = {
  heading: 'Skills',
  intro: 'Software and tools, from process simulation to AI and media.',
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
  heading: 'Certifications and training',
  intro: '{count} courses, from process safety to food production and cybersecurity.',
  entries: [
    { name: 'SAChE Process Safety Fundamentals', issuer: 'AIChE', year: '2026', logo: logos.aiche },
    { name: 'Cybersecurity Defense Analyst Pathway Exam', issuer: 'Cisco', year: '2026', logo: logos.cisco },
    { name: 'AWS AI Practitioner Challenge', issuer: 'Udacity', year: '2026', logo: logos.udacity },
    { name: 'Food Product Development Training', issuer: 'Nestlé', year: '2025', logo: logos.nestle },
    { name: 'Solution Creation Training', issuer: 'Nestlé', year: '2025', logo: logos.nestle },
    { name: 'Virtual Assistant Course', issuer: 'ALX', year: '2024', logo: logos.alx },
    { name: 'Data Analytics Essentials', issuer: 'Cisco', year: '2024', logo: logos.cisco },
    // Add this when the certificate arrives:
    // { name: 'Energy Transition Academy', issuer: 'University of Chile', year: '2026' },
  ],
};

export const hackathons: { heading: string; intro: string; entries: Tag[] } = {
  heading: 'Hackathons',
  intro: '{count} AI and engineering challenges, including one finalist place.',
  entries: [
    { name: 'USAII Global AI Hackathon', issuer: 'Finalist, Graduate Level Track', year: 'June 2026', logo: logos.usaii },
    { name: 'Frontier Engineering Challenge', issuer: 'Micro1', year: 'August 2026', logo: logos.micro1 },
    { name: 'Open Agent Hackathon', issuer: 'Zetaris and SpaceX', year: 'November 2026', logo: logos.zetaris },
  ],
};

export const about = {
  heading: 'About',
  entries: [
    {
      q: 'Why chemical engineering',
      a: 'To cut the damage industry does to the environment and move production towards cleaner systems.',
    },
    {
      q: 'Hands-on experience',
      a: 'Production work where environmentally friendly materials and low costs came first, plus exposure to industrial machining and process optimisation.',
    },
    {
      q: 'Career goal',
      a: 'Engineering that makes production sustainable: less waste, lower emissions and processes that still make business sense.',
    },
    { q: 'Outside coursework', a: 'Research, creative projects and journalism.' },
  ],
};

export const education = {
  heading: 'Education',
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
  heading: 'Contact',
  blurb: 'For roles, projects or questions, use the button or turn the wheel to start an email.',
};

export const titleBlock = [
  ['Drawn by', profile.name],
  ['Location', profile.location],
  ['Checked by', 'You, just now'],
  ['Scale', 'Not to scale'],
];
