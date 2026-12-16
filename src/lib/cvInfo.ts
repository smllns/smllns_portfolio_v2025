// CV for the home page, and contacts
export const CV_FILE = '/MariiaSmolianskaiaFrontendDev.pdf';

export const CONTACTS = {
  email: 'marysmoly@gmail.com',
  github: 'https://github.com/smllns',
  linkedIn: 'https://www.linkedin.com/in/smllns/',
};

interface Job {
  company: string;
  when: string;
  did: string[];
}

export const JOBS: Job[] = [
  {
    company: 'Confidential (NDA)',
    when: '10/2025 – now',
    did: [
      'Building and maintaining production React/TypeScript interfaces within a component-driven architecture',
      'Developing reusable UI components and contributing to shared frontend architecture',
      'Working on interactive data visualizations and complex UI states',
      'Improving frontend consistency, accessibility and maintainability across shared components',
      'Collaborating with designers and backend engineers to deliver production features',
    ],
  },
  {
    company: 'Multiverse 111 Ltd',
    when: '06/2025 – 09/2025',
    did: [
      'Refactored the registration flow using React Hook Form and Zod, improving validation consistency and maintainability',
      'Worked in a monorepo with shared components, i18n, API integrations and CMS-driven content',
      'Contributed to PWA improvements, including offline support and push notification research',
      'Created technical documentation to improve developer onboarding and knowledge sharing',
    ],
  },
  {
    company: 'Lunera',
    when: '07/2023 – 06/2025',
    did: [
      'Delivered client-facing websites from initial requirements and design through production',
      'Translated design prototypes into responsive, reusable interfaces with high visual fidelity',
      'Implemented interactive UI and animations while maintaining performance and accessibility',
      'Collaborated closely with designers and clients to turn business requirements into frontend solutions',
    ],
  },
  {
    company: 'Alpha Profit',
    when: '04/2022 – 07/2023',
    did: [
      'Contributed to the development of an internal analytics dashboard for monitoring key performance metrics',
      'Implemented user authentication, interactive data tables and data visualizations',
      'Integrated frontend interfaces with backend APIs and handled data-driven UI states',
    ],
  },
];

export const SKILLS =
  'TypeScript, JavaScript, CSS, HTML, React, Next.js, Tailwind CSS, React Hook Form, Zod, Git, monorepos, GraphQL and REST APIs, i18n, CMS, GSAP, Framer Motion';
