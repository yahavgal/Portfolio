// Project content. The Projects page and the case-study view render straight
// from this file, so adding a project means adding an entry here.
//
// `discipline` is 'design', 'code' or 'both' and picks the accent color.
// `cover` names the artwork component used for the card and the case study.

export const projects = [
  {
    slug: 'synapse',
    name: 'Synapse',
    kind: 'Mobile app',
    status: 'In development',
    discipline: 'both',
    cover: 'synapse',
    summary: 'Fitness and mindfulness, brought together.',
    description:
      'Synapse is a fitness and mindfulness app that brings Body and Mind together. I design it in Figma and build it on my own in React Native, Expo and TypeScript.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Figma'],
    facts: [
      { label: 'Role', value: 'Solo designer and developer' },
      { label: 'Timeline', value: '2022 – present' },
      { label: 'Platform', value: 'Android and iOS' },
      { label: 'Status', value: 'Preview build' },
    ],
    sections: [
      {
        id: 'built',
        title: 'What I’ve built',
        list: [
          {
            title: 'A design system',
            text: 'Color and type tokens and reusable components, shared between Figma and code.',
          },
          {
            title: 'Complex interactions',
            text: 'Interactions like guided exercise sessions with animated tempo and timing, turned from design into working code.',
          },
          {
            title: 'A build that runs',
            text: 'Synapse runs today as a preview build on Android and iOS.',
          },
        ],
      },
      {
        id: 'status',
        title: 'Where it stands',
        body: [
          'Synapse is still in development and the repository is private, with more to share as it takes shape.',
        ],
      },
    ],
    palette: {
      title: 'The palette',
      note: 'This site wears Synapse’s colors: red for Body, amber for Mind, and gold for where the two meet.',
      swatches: [
        { name: 'Graphite', hex: '#0B0C0A' },
        { name: 'Body Red', hex: '#EF4444' },
        { name: 'Mind Amber', hex: '#FD9C00' },
        { name: 'Solar Gold', hex: '#E9B85F' },
      ],
    },
    links: [],
  },
  {
    slug: 'shrine',
    name: 'Shrine',
    kind: 'App concept',
    status: 'Design concept',
    discipline: 'design',
    cover: 'shrine',
    summary: 'A mindfulness app for daily growth, designed end to end in Figma.',
    description:
      'Shrine is a mindfulness app concept: one place for daily mindfulness exercises, guided meditation and a way to see your own growth over time. I took it from user flows and wireframes to a high-fidelity, interactive prototype.',
    stack: ['Figma', 'Photoshop', 'Balsamiq'],
    facts: [
      { label: 'Role', value: 'Product design' },
      { label: 'Timeline', value: '2022 – 2023' },
      { label: 'Tools', value: 'Figma, Photoshop, Balsamiq' },
      { label: 'Outcome', value: 'Pilot proposals from 3 startups' },
    ],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        body: [
          'People struggle to keep a mindfulness practice going. Existing apps offer little structure or personal engagement, and the practice is hard to fit around a busy schedule.',
        ],
      },
      {
        id: 'approach',
        title: 'The approach',
        body: [
          'I designed and prototyped an app that combines daily mindfulness activities, personal habit tracking and guided meditation sessions, with customized reminders and user journeys that help people stay committed to their goals.',
        ],
        list: [
          {
            title: 'Personalized plans',
            text: 'Set your goals and receive meditation and mindfulness routines tailored to them.',
          },
          {
            title: 'Reminders that fit the day',
            text: 'Customizable reminders that keep the practice going, even on hectic days.',
          },
          {
            title: 'Progress tracking',
            text: 'Detailed logs and visual tracking of habits and improvement over time.',
          },
          {
            title: 'Cross-platform',
            text: 'Planned for iOS and Android with React Native.',
          },
        ],
      },
      {
        id: 'screens',
        title: 'Screens',
        wide: true,
        screens: [
          {
            src: '/projects/shrine/home.webp',
            title: 'Home',
            caption: 'The day at a glance: a recommended routine, progress and what comes next.',
          },
          {
            src: '/projects/shrine/routine.webp',
            title: 'Morning routine',
            caption: 'The habits inside a routine, and the colleagues who have completed it.',
          },
          {
            src: '/projects/shrine/in-session.webp',
            title: 'In session',
            caption: 'A routine in progress: the current exercise, the muscles it works and a timer.',
          },
          {
            src: '/projects/shrine/meditation.webp',
            title: 'Meditation',
            caption: 'A guided session with audio and step-by-step instructions.',
          },
          {
            src: '/projects/shrine/assistant.webp',
            title: 'Assistant',
            caption: 'Suggestions for a discomfort: exercises to add or swap, and physicians nearby.',
          },
          {
            src: '/projects/shrine/pantry.webp',
            title: 'Pantry',
            caption: 'Groceries tracked by where they are kept and when they expire.',
          },
          {
            src: '/projects/shrine/sleep.webp',
            title: 'Sleep',
            caption: 'A sleep session with an alarm and a short tip for winding down.',
          },
        ],
      },
      {
        id: 'challenges',
        title: 'What made it hard',
        list: [
          {
            title: 'Depth without overwhelm',
            text: 'The user journey had to be simple enough for someone new and still deep enough for an experienced user. It taught me how to balance simplicity with functionality.',
          },
          {
            title: 'A startup that stopped at the prototype',
            text: 'Shrine started as a startup with a partner. We parted ways before it reached full development, so it stayed a prototype. The design phase still taught me a great deal about running an early-stage product.',
          },
        ],
      },
      {
        id: 'outcome',
        title: 'Outcome',
        list: [
          {
            title: 'A complete prototype',
            text: 'A fully interactive Figma prototype with high-fidelity screens, user flows, custom user journeys and an integrated habit tracker.',
          },
          {
            title: 'Interest in a pilot',
            text: 'Three startups sent proposals to take part in a pilot program using the app.',
          },
          {
            title: 'What I kept',
            text: 'Real experience in product design, wireframing and managing a startup project.',
          },
        ],
      },
    ],
    links: [
      {
        label: 'Open the prototype',
        href: 'https://www.figma.com/proto/7NvtmH1Rg0q5MJB6pAqMSH/Shrine?node-id=0-1&t=Im2ZW8MHQwubePfL-1',
      },
      {
        label: 'Presentation',
        href: 'https://www.canva.com/design/DAGYgmcPfAI/VcF52ta3kBPgxeWnYSBpkg/edit?utm_content=DAGYgmcPfAI&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
      },
    ],
  },
  {
    slug: 'portfolio',
    name: 'Portfolio website',
    kind: 'Website',
    status: 'Live',
    discipline: 'both',
    cover: 'portfolio',
    summary: 'The site you are on. Responsive, animated and open source.',
    description:
      'The site you are on: a responsive portfolio built with React and styled-components, with Framer Motion for the transitions and a small serverless API behind the contact form. The source is public.',
    stack: ['React', 'styled-components', 'Framer Motion', 'Node.js'],
    facts: [
      { label: 'Role', value: 'Design and development' },
      { label: 'Timeline', value: '2025 – present' },
      { label: 'Stack', value: 'React, React Router, styled-components, Framer Motion' },
      { label: 'Hosting', value: 'Vercel' },
    ],
    sections: [
      {
        id: 'build',
        title: 'How it is built',
        list: [
          {
            title: 'One theme file',
            text: 'Colors, radii, layout and easing are defined once and used on every page.',
          },
          {
            title: 'Projects open in place',
            text: 'The card you click grows into its case study, and every case study has its own URL.',
          },
          {
            title: 'A contact form that checks its input',
            text: 'It posts to a serverless function that validates each field, filters bots with a honeypot and sends mail through Nodemailer.',
          },
          {
            title: 'Keyboard and screen-reader support',
            text: 'Dialogs hold focus and hand it back when they close, and animation steps aside for people who ask for reduced motion.',
          },
          {
            title: 'Tests',
            text: 'Component tests with React Testing Library, and API tests with Node’s built-in test runner.',
          },
        ],
      },
    ],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/yahavgal/Portfolio' }],
  },
];

export const findProject = (slug) => projects.find((project) => project.slug === slug);
