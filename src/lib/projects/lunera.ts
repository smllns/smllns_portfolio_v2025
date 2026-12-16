// the lunera project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

const luneraBehind: BehindStory[] = [
  {
    title: 'Waves that never stop',
    image: '/lunerabehind1.jpg',
    problem:
      'The whole site flows: soft waves move along the edge of every section. Drawing and animating each one by hand in SVG would have meant a lot of path maths for every wave.',
    solution:
      'Used react-wavify, which draws a moving SVG wave from a few settings like height, amplitude, speed and number of points. Layering waves of different colours and speeds gave every edge its own gentle motion.',
  },
  {
    title: 'A menu that keeps the curve',
    image: '/lunerabehind-sidebar.jpg',
    problem:
      'Everything on the site is round: waves, moons, soft corners. A plain straight sidebar menu broke that look.',
    solution:
      'Gave the slide-out menu a curved edge, an SVG path drawn along its left side that moves in with the panel in Framer Motion. The links slide in one after another, and a small dot marks the one under the cursor.',
  },
  {
    title: 'A wall of projects in perspective',
    image: '/lunerabehind3.jpg',
    problem:
      'The agency wanted to show a lot of work in one place, without it turning into an ordinary grid of thumbnails.',
    solution:
      'Built the section on the Hero Parallax component from Aceternity UI: rows of screenshots tilted in 3D slide in opposite directions as you scroll, then straighten out under the heading.',
  },
];

export const lunera: ProjectInfo = {
  slug: 'lunera',
  text: 'Lunera',
  image: '/luneramain2.png',
  aboutPics: ['/lunabout1.png', '/lunabout2.png', '/lunabout3.png'],
  tagline:
    'I worked at Lunera and built its own site and much of the work it made for clients.',
  year: '2023 to 2025',
  type: 'Agency site and client work',
  platform: 'Web, desktop and mobile',
  notesColor: '#2563eb',
  brightColor: '#7cc4ff',
  video: '/lunera-showreel.mp4',
  mobileVideo: '/lunera-phone.mp4',
  behind: luneraBehind,
  videoNote:
    'A walk through the agency’s own website: the loader, the hero, services, selected work, how the studio works and contacts.',
  description:
    'Lunera is a sleek and minimalistic website for a creative design agency. Built with a focus on visual storytelling and smooth motion, it combines elegant typography, dynamic layouts, and seamless transitions to showcase the agency’s portfolio in an immersive way.',
  link: 'https://lunera.studio/',

  features: [
    {
      title: 'Responsive Design',
      description:
        'The Lunera website is fully responsive, ensuring a seamless experience on desktop, tablet, and mobile devices.',
    },
    {
      title: 'Interactive Animations',
      description:
        'Smooth, high-quality animations enhance user engagement and make navigation feel dynamic and modern.',
    },
    {
      title: 'Custom Themes',
      description:
        'Supports multiple visual themes for a stylish, brand-aligned look and feel across the site.',
    },
    {
      title: 'Preloader + Menu',
      description:
        'Includes a sleek preloader and interactive menu for smooth transitions between pages and sections.',
    },
    {
      title: 'Portfolio + Project Cards',
      description:
        'Displays work examples in interactive, pop-up cards with hover effects and smooth entrance animations.',
    },
    {
      title: 'Contact Form',
      description:
        'A fully functional contact form allows clients to easily get in touch with Lunera for inquiries and collaborations.',
    },
    {
      title: 'Smooth UX',
      description:
        'Overall site experience is polished and fluid, with seamless scrolling, hover effects, and transitions.',
    },
    {
      title: 'Showcasing Agency Work',
      description:
        'Designed to effectively highlight Lunera’s projects and services with visually engaging layouts and interactive elements.',
    },
    {
      title: 'High Performance',
      description:
        'Optimized for speed and smoothness, ensuring quick loading and responsive interactions.',
    },
  ],
  technologies: [
    {
      title: 'Next.js',
      layer: 'client',
      description:
        'A React-based framework used to build a fast, SEO-friendly, and server-side rendered front-end for the Lunera website.',
    },
    {
      title: 'React',
      layer: 'client',
      description: 'Builds the whole interface out of components.',
    },
    {
      title: 'TypeScript',
      layer: 'client',
      description:
        'Ensures type safety, better maintainability, and reduces runtime errors during development.',
    },
    {
      title: 'Tailwind CSS',
      layer: 'client',
      description:
        'A utility-first CSS framework used to create responsive, modern layouts with clean and consistent styling.',
    },
    {
      title: 'tw-animate-css',
      layer: 'motion',
      description:
        'A Tailwind plugin providing prebuilt CSS animations for smooth transitions and visual effects.',
    },
    {
      title: 'Framer Motion',
      layer: 'motion',
      description:
        'A powerful animation library used for smooth transitions, page animations, and interactive motion effects.',
    },
    {
      title: 'Lucide React',
      layer: 'client',
      description:
        'A modern icon library offering customizable, scalable SVG icons integrated directly as React components.',
    },
    {
      title: 'React Icons',
      layer: 'client',
      description: 'The rest of the icons, like the close cross in the menu.',
    },
    {
      title: 'Next Themes',
      layer: 'client',
      description:
        'Used for implementing light and dark modes and managing global theme state across the site.',
    },
    {
      title: '@theme-toggles/react',
      layer: 'client',
      description:
        'Provides animated, accessible theme toggle components for switching between color modes.',
    },
    {
      title: 'Sonner',
      layer: 'client',
      description:
        'A toast/notification library used to display non-intrusive user feedback messages.',
    },
    {
      title: 'Next.js API route',
      layer: 'server',
      description:
        'Takes the contact form and passes each message on to Telegram.',
    },
    {
      title: 'Telegram Bot API',
      layer: 'data',
      description:
        'A bot that delivers every contact form message straight to the team’s Telegram chats.',
    },
    {
      title: 'React Wavify',
      layer: 'motion',
      description:
        'Creates dynamic, animated wave shapes for decorative UI elements and smooth visual flow.',
    },
    {
      title: 'Aceternity UI',
      layer: 'motion',
      description:
        'The Hero Parallax component behind the tilted wall of projects.',
    },
    {
      title: 'Clsx',
      layer: 'client',
      description:
        'Utility for conditionally joining class names in React components.',
    },
    {
      title: 'class-variance-authority',
      layer: 'client',
      description:
        'A library for managing variant-based class names, improving component reusability.',
    },
    {
      title: 'tailwind-merge',
      layer: 'client',
      description:
        'Utility that intelligently merges Tailwind CSS classes, preventing conflicts and redundancy.',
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
