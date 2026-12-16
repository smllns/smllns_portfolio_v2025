// the crumb-bakery project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

const crumbBehind: BehindStory[] = [
  {
    title: 'A bakery in three languages',
    image: '/crumbbehind1.jpg',
    problem:
      'The bakery’s customers speak different languages, so the site had to work in English, Ukrainian and Bulgarian, and the playful handwritten fonts have no Cyrillic letters.',
    solution:
      'All the copy lives in translation files read with next-intl, and a small switcher changes the language on the spot. For Ukrainian and Bulgarian the text swaps to fonts that have Cyrillic, and the longer Bulgarian lines get a slightly smaller size so the layout holds.',
  },
  {
    title: 'Every bread gets the whole screen',
    image: '/crumbbehind2.jpg',
    problem:
      'In an ordinary grid every loaf looks the same, and each one deserves a moment of its own.',
    solution:
      'The menu scrolls sideways while you scroll down, one bread at a time, and the whole page takes on that bread’s colour, with its name repeated in outline behind it. Each product feels different, and people stay to see the next one.',
  },
  {
    title: 'Splitting the name open',
    image: '/crumbbehind3.jpg',
    problem:
      'On the about page I wanted the big CRUMB to break open like a loaf and reveal the baker’s story inside, all driven by the scroll.',
    solution:
      'The name is drawn twice, each copy showing only its top or bottom half. The block is pinned while the halves slide apart with GSAP, each pulling along a panel in the page colour that was hiding the text, so the story appears in the gap. Every distance comes from the section’s height, so it works on any screen.',
  },
];

export const crumbBakery: ProjectInfo = {
  slug: 'crumb-bakery',
  text: 'Crumb Bakery',
  image: '/crumb.png',
  aboutPics: ['/crumbabout1.png', '/crumbabout2.png', '/crumbabout3.png'],

  tagline: 'Fresh bread, warm tones and a little play.',
  year: '2025',
  type: 'Website for a local bakery',
  platform: 'Web, in three languages',
  video: '/crumb-bakery-showreel.mp4',
  mobileVideo: '/crumb-bakery-phone.mp4',
  behind: crumbBehind,
  videoNote:
    'A walk through the site: the loader, the hero, a scroll through the breads, the baker’s story and how to order.',
  description:
    'Crumb Bakery is a warm and inviting website for a local artisan bakery. It highlights handcrafted bread through soft textures, cozy tones, and playful animations, blending modern web aesthetics with a sense of homemade comfort.',
  link: 'https://crumb-bakery.vercel.app/',
  features: [
    {
      title: 'WebGL Hero Section',
      description:
        'A visually captivating hero section featuring an interactive WebGL 3D bread animation that sets the warm and artisanal tone of the website.',
    },
    {
      title: 'Smooth Animations',
      description:
        'Subtle GSAP-powered transitions and motion effects create a soft, handcrafted feeling while maintaining modern web fluidity.',
    },
    {
      title: 'Responsive Design',
      description:
        'Fully responsive layout optimized for all screen sizes — from mobile to desktop — ensuring a cozy browsing experience everywhere.',
    },
    {
      title: 'Multilingual Support',
      description:
        'The website supports English, Bulgarian, and Ukrainian languages with smooth locale switching and translated UI elements.',
    },
    {
      title: 'Interactive Bread Menu',
      description:
        'A horizontally scrollable bread menu that allows users to browse different bakery products in an engaging, tactile way.',
    },
    {
      title: 'Animated About Section',
      description:
        'An expanding “About” section with gentle reveal animations that tell the story behind the bakery’s craft and traditions.',
    },
    {
      title: 'Modern Tech Stack',
      description:
        'Built with Next.js, React, TailwindCSS, and GSAP — combining modern web performance with handcrafted visual storytelling.',
    },
  ],
  technologies: [
    {
      title: 'Next.js',
      layer: 'client',
      description:
        'Framework for a fast bakery site with server-side rendering and routing.',
    },
    {
      title: 'React',
      layer: 'client',
      description: 'Builds the interface out of components.',
    },
    {
      title: 'TypeScript',
      layer: 'client',
      description:
        'Adds type safety and improves code maintainability throughout the project.',
    },
    {
      title: 'Tailwind CSS',
      layer: 'client',
      description:
        'Utility-first CSS framework used for building a clean, responsive, and cohesive design system.',
    },
    {
      title: 'next-intl',
      layer: 'client',
      description:
        'Handles multilingual support, enabling seamless language switching across the site.',
    },
    {
      title: 'GSAP',
      layer: 'motion',
      description:
        'Animation library used to create engaging transitions, scroll effects, and dynamic motion throughout the UI.',
    },
    {
      title: 'Lenis',
      layer: 'motion',
      description:
        'Provides smooth scrolling and a refined browsing experience for users.',
    },
    {
      title: 'three.js',
      layer: 'motion',
      description:
        'Draws the 3D bread on the hero and the other decorative 3D elements.',
    },
    {
      title: '@react-three/fiber',
      layer: 'motion',
      description: 'Builds the 3D scenes out of React components.',
    },
    {
      title: 'drei',
      layer: 'motion',
      description: 'Ready-made helpers that keep the 3D scenes short.',
    },
    {
      title: 'React Wavify',
      layer: 'motion',
      description:
        'Creates animated wave backgrounds for soft, organic motion effects.',
    },
    {
      title: 'React Icons',
      layer: 'client',
      description:
        'Provides scalable and consistent icons across the user interface.',
    },
    {
      title: 'Turbopack',
      layer: 'tools',
      description:
        'The fast Next.js bundler, used for both development and builds.',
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
