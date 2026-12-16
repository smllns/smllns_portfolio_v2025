// the fe-interview-hub project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

const feHubBehind: BehindStory[] = [
  {
    title: 'Notion as the CMS',
    image: '/fehubbehind1.jpg',
    problem:
      'Hundreds of questions, each with an answer, a code example, a topic and a difficulty, had to be easy to add and fix without touching the code.',
    solution:
      'They live in a Notion database. A server route asks it for one section at a time, follows Notion’s pages of a hundred results until every question is in, and turns each row into a clean question object for the cards.',
  },
  {
    title: 'A background for every topic',
    image: '/fehubbehind2.jpg',
    problem:
      'Six topics in the same layout looked alike, and it was hard to feel which one you were in.',
    solution:
      'Gave each section its own animated background: glitching letters for JavaScript, an aurora for CSS, a grid of squares for HTML, lightning for React, a glowing orb for Tailwind and particles for TypeScript. One config ties every section to its background and settings, and the colours follow the light or dark theme.',
  },
  {
    title: 'Favourites with one source',
    image: '/fehubbehind3.jpg',
    problem:
      'People wanted to save the questions they struggle with, but the questions themselves live in Notion, not in my database.',
    solution:
      'Accounts run on Supabase, with sign up, login, password reset by mail and account deletion. A profile keeps only the ids of saved questions, and the favourites page fetches those pages from Notion in parallel, so every question has a single source.',
  },
];

export const feInterviewHub: ProjectInfo = {
  slug: 'fe-interview-hub',
  text: 'FE Interview Hub',
  image: '/femain2.png',
  aboutPics: ['/feabout1.png', '/feabout2.png', '/feabout3.png'],
  tagline: 'Every frontend interview question, sorted by topic.',
  year: '2025',
  type: 'Learning platform for developers',
  platform: 'PWA, installable on phone and desktop',
  code: 'https://github.com/smllns/FE-Interview-Hub',
  video: '/fe-interview-hub-showreel.mp4',
  mobileVideo: '/fe-interview-hub-phone.mp4',
  behind: feHubBehind,
  videoNote:
    'A walk through the site: the terminal intro, picking a topic, practising questions, opening answers and saving favourites.',
  description:
    'FE Interview Hub is a resource platform for frontend developers preparing for interviews. It contains a curated collection of questions and answers, organized by topics, to help developers get ready for technical interviews.',
  link: 'https://fe-interview-hub.vercel.app/',

  features: [
    {
      title: 'Comprehensive Question Bank',
      description:
        'Hundreds of curated frontend interview questions organized by category — HTML, CSS, JavaScript, Tailwind, React, TypeScript, and your saved Favourites.',
    },
    {
      title: 'Flexible Filtering System',
      description:
        'Easily filter questions by topic or knowledge level — Beginner, Mid, or Senior — to focus on exactly what you need to practice.',
    },
    {
      title: 'Two Study Modes',
      description:
        'Choose between Quiz Mode, where answers are hidden until you reveal them, or Learning Mode, showing both question and answer for continuous study.',
    },
    {
      title: 'Favourites System',
      description:
        'Save your favourite questions 💚 and revisit them anytime in a dedicated tab. Requires a quick registration or login.',
    },
    {
      title: 'User Settings',
      description:
        'Manage your account with ease — change password, log out, or permanently delete your profile from within the app.',
    },
    {
      title: 'Feedback Form',
      description:
        'A built-in feedback button lets you share ideas, report issues, or suggest new topics directly to the developer.',
    },
    {
      title: 'Light and Dark Themes',
      description:
        'Switch effortlessly between light and dark modes to study comfortably in any environment.',
    },
    {
      title: 'Fully Responsive Design',
      description:
        'Optimized for all devices — whether on desktop, tablet, or mobile, your study experience stays smooth and consistent.',
    },
    {
      title: 'PWA Support',
      description:
        'Install the app as a Progressive Web App for instant offline access and native-like performance on both desktop and mobile.',
    },
  ],
  technologies: [
    {
      title: 'Next.js',
      layer: 'client',
      description:
        'Framework for the app, with server-side rendering, routing and the API routes.',
    },
    {
      title: 'React',
      layer: 'client',
      description: 'Builds the whole interface out of components.',
    },
    {
      title: 'TypeScript',
      layer: 'client',
      description: 'Type safety across the pages, components and API routes.',
    },
    {
      title: 'Tailwind CSS',
      layer: 'client',
      description:
        'Utility-first CSS framework used for consistent, responsive, and easily maintainable styling.',
    },
    {
      title: 'Next.js API routes',
      layer: 'server',
      description:
        'Fetch the questions and favourites from Notion, send feedback by mail and delete accounts.',
    },
    {
      title: 'Notion API',
      layer: 'data',
      description:
        'Used as a lightweight CMS to store and manage all interview questions and answers.',
    },
    {
      title: 'Supabase',
      layer: 'data',
      description:
        'Handles authentication and stores user favorites securely with a PostgreSQL backend.',
    },
    {
      title: 'React Hook Form',
      layer: 'client',
      description: 'Handles the sign up, login and password forms.',
    },
    {
      title: 'Zod',
      layer: 'client',
      description: 'Type-safe validation rules for those forms.',
    },
    {
      title: 'Lucide React',
      layer: 'client',
      description:
        'Icon library providing clean and consistent SVG icons across the UI.',
    },
    {
      title: 'React Hot Toast',
      layer: 'client',
      description:
        'Displays non-intrusive toast notifications for user feedback and system messages.',
    },
    {
      title: 'React Syntax Highlighter',
      layer: 'client',
      description:
        'Renders formatted code snippets within interview answers for better readability.',
    },
    {
      title: 'Radix UI',
      layer: 'client',
      description:
        'Provides accessible, composable primitives for building modals, drawers, and other interactive components.',
    },
    {
      title: 'clsx',
      layer: 'client',
      description: 'Composes conditional class names.',
    },
    {
      title: 'tailwind-merge',
      layer: 'client',
      description: 'Resolves conflicting Tailwind classes.',
    },
    {
      title: 'Lodash',
      layer: 'client',
      description:
        'Its debounce keeps the favourites from being refetched on every quick change.',
    },
    {
      title: 'next-pwa',
      layer: 'client',
      description:
        'Enables full Progressive Web App capabilities, including offline access and installability.',
    },
    {
      title: 'Nodemailer',
      layer: 'server',
      description:
        'Handles sending feedback submissions via email directly from the site.',
    },
    {
      title: 'Framer Motion',
      layer: 'motion',
      description:
        'Used to create smooth page transitions and interactive animations throughout the app.',
    },
    {
      title: 'ShaderGradient',
      layer: 'motion',
      description: 'The slowly moving gradient behind the settings page.',
    },
    {
      title: 'OGL',
      layer: 'motion',
      description:
        'A small WebGL library behind some of the animated backgrounds.',
    },
    {
      title: 'React Bits',
      layer: 'motion',
      description:
        'The animated topic backgrounds, like the glitching letters and the aurora.',
    },
    {
      title: 'Magic UI',
      layer: 'motion',
      description: 'Animated components adapted from Magic UI.',
    },
    {
      title: 'UI Layouts',
      layer: 'motion',
      description: 'Components adapted from UI Layouts.',
    },
    {
      title: 'ESLint',
      layer: 'tools',
      description: 'Catches mistakes before they ship.',
    },
    {
      title: 'Prettier',
      layer: 'tools',
      description: 'Keeps the code formatted the same way everywhere.',
    },
  ],
};
