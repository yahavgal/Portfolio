// The About page renders from this file. It mirrors my CV.

export const about = {
  lead: 'I’m a designer who codes.',
  paragraphs: [
    'I designed and built a mobile app on my own, from Figma to a working React Native product with its own design system. That app is Synapse, a fitness and mindfulness app.',
    'I also spent seven years managing teams, which taught me to communicate clearly and stay calm under pressure.',
  ],
};

export const facts = [
  { label: 'Based in', value: 'Israel' },
  { label: 'Languages', value: 'Hebrew (native), English (fluent)' },
  { label: 'Focus', value: 'UI engineering, product design' },
  { label: 'Status', value: 'Open to work' },
];

// `discipline` picks the accent: red for code, amber for design.
export const skills = [
  {
    title: 'Frontend',
    discipline: 'code',
    items: ['React', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'styled-components'],
  },
  {
    title: 'Design',
    discipline: 'design',
    items: ['Figma', 'UX and UI design', 'Prototyping', 'Design systems and tokens'],
  },
  {
    title: 'Tools',
    discipline: 'both',
    items: ['Git', 'GitHub', 'SQL', 'AI-assisted development (Claude Code, Codex)'],
  },
];

// Product work and management work side by side, most recent first.
// `kind` is shown as a small tag on each row.
export const experience = [
  {
    role: 'Solo designer and developer',
    place: 'Synapse',
    period: '2022 – present',
    kind: 'Product',
    text: 'A fitness and mindfulness mobile app, designed in Figma and built in React Native, Expo and TypeScript.',
  },
  {
    role: 'Floor Manager',
    place: 'Burkin Bread',
    period: '2025 – 2026',
    kind: 'Management',
    text: 'Ran the shop floor day to day: customer service and the staff on shift.',
  },
  {
    role: 'Bakery Manager',
    place: 'Elchanan Bread',
    period: '2023 – 2025',
    kind: 'Management',
    text: 'Managed daily operations and a team of 15: shifts, orders and suppliers.',
  },
  {
    role: 'Product designer',
    place: 'Shrine',
    period: '2022 – 2023',
    kind: 'Product',
    text: 'A high-fidelity prototype of a mindfulness app, designed in Figma.',
  },
  {
    role: 'Manager and Bar Manager',
    place: 'Vivino, chef restaurant',
    period: '2019 – 2023',
    kind: 'Management',
    text: 'Managed the restaurant with up to 25 employees on shift, and trained new staff.',
  },
];

export const education = [
  {
    title: 'Full-Stack Developer certificate',
    place: 'Codecademy',
    period: '2023',
  },
];
