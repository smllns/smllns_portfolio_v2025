// the film-club project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

const filmClubBehind: BehindStory[] = [
  {
    title: 'Posters only when they are needed',
    image: '/filmclubbehind1.jpg',
    problem:
      'The library holds every film I have rated, and each poster comes from TMDb. Asking for hundreds of them the moment the page opens would be slow and flood the API.',
    solution:
      'The list shows twenty films at a time and adds the next twenty as you near the end. Each card asks for its poster only once it scrolls into view, through my own API route that keeps every poster it finds in MongoDB, so a film is looked up on TMDb just once.',
  },
  {
    title: 'One film page, two sources',
    image: '/filmclubbehind2.jpg',
    problem:
      'Each film page needs my own rating next to the cast, crew and details, and a few titles in my lists are series rather than films.',
    solution:
      'My rating and Letterboxd link come from my CSV, everything else from TMDb. One server route searches films first and falls back to TV shows, gathers credits and details, and caches the whole result in MongoDB, so each title is fetched only once.',
  },
  {
    title: 'Contacts that melt down the page',
    image: '/filmclubbehind3.jpg',
    problem:
      'I wanted the contacts page to feel playful, with thick pink paint dripping down as you scroll, which plain CSS cannot do.',
    solution:
      'Adapted a WebGL shader from a CodePen concept and drew it on a canvas. GSAP ScrollTrigger passes the scroll progress into the shader, so the drips stretch further the more you scroll, and from halfway down the contact cards fade in one after another.',
  },
];

export const filmClub: ProjectInfo = {
  slug: 'film-club',
  text: 'Film Club',
  image: '/filmmain.png',
  aboutPics: ['/filmabout1.png', '/filmabout2.png', '/filmabout3.png'],
  tagline: 'Two thousand films, rated and kept in one place.',
  year: '2025',
  type: 'Personal film archive',
  platform: 'Web',
  code: 'https://github.com/smllns/smllns-film-club',
  video: '/film-club-showreel.mp4',
  mobileVideo: '/film-club-phone.mp4',
  behind: filmClubBehind,
  videoNote:
    'A walk through the site: the intro, the library’s welcome page, the curated lists and one list’s wall of posters.',
  description:
    'Film Club is a personal movie collection site where users can explore curated film lists with striking visuals. Designed for film enthusiasts, it offers interactive transitions, poster galleries, and a cinematic atmosphere inspired by classic and modern cinema.',
  link: 'https://smllns-film-club.vercel.app/',
  features: [
    {
      title: 'Visual Experience + Intro',
      description:
        'The site opens with a visually striking introduction, combining experimental layouts, smooth animations to create a unique cinematic browsing experience.',
    },
    {
      title: 'Full Movie Collection',
      description:
        'Access my entire rated movie collection from Letterboxd, featuring over 2000 titles.',
    },
    {
      title: 'Powerful Search',
      description:
        'Search movies quickly by title and year to find exactly what you’re looking for.',
    },
    {
      title: 'Detailed Movie Pages',
      description:
        'Explore movie details with external data integration from TMDb API.',
    },
    {
      title: 'Curated Movie Lists',
      description:
        'Four curated lists: Unhinged Women Who Self Destruct, Unusual Animation, Manic Pixie Dream Girling, and Personal Favourites.',
    },
    {
      title: 'Contact Page',
      description:
        'Find all my social media links on a dedicated contact page.',
    },
    {
      title: 'Smooth Animations',
      description:
        'High-quality animations and transitions enhance the browsing experience.',
    },
    {
      title: 'Responsive Design',
      description:
        'Fully responsive design ensures a smooth experience on both desktop and mobile.',
    },
  ],
  technologies: [
    {
      title: 'Next.js',
      layer: 'client',
      description:
        'A React-based framework used for building an interactive, server-side rendered front-end with optimized routing and performance.',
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
        'Provides type safety and better code maintainability, reducing runtime errors during development.',
    },
    {
      title: 'Tailwind CSS',
      layer: 'client',
      description:
        'A utility-first CSS framework enabling rapid creation of responsive and visually consistent user interfaces.',
    },
    {
      title: 'PapaParse',
      layer: 'client',
      description:
        'A CSV parsing library used to efficiently import and manage large datasets, such as movie lists.',
    },
    {
      title: 'Next.js API routes',
      layer: 'server',
      description:
        'Ask TMDb for posters and film details and keep every answer in MongoDB, so each film is looked up once.',
    },
    {
      title: 'TMDb API',
      layer: 'data',
      description:
        'Integrated for fetching external movie posters, ratings, and metadata to enrich the film library experience.',
    },
    {
      title: 'MongoDB',
      layer: 'data',
      description:
        'Used as a caching layer to store movie metadata and poster URLs, improving performance and reducing external API calls.',
    },
    {
      title: 'Framer Motion',
      layer: 'motion',
      description:
        'A modern animation library for smooth transitions and microinteractions across UI components.',
    },
    {
      title: 'GSAP',
      layer: 'motion',
      description:
        'Used for advanced motion design, scroll-based effects, and custom animations throughout the site.',
    },
    {
      title: 'Lenis',
      layer: 'motion',
      description:
        'Provides a smooth scrolling experience, creating a polished and immersive user flow.',
    },
    {
      title: 'Three.js',
      layer: 'motion',
      description: 'Draws the animated 3D blob in the background.',
    },
    {
      title: 'React Three Fiber',
      layer: 'motion',
      description:
        'A React renderer for Three.js used to create 3D backgrounds and visual effects.',
    },
    {
      title: '@react-three/drei',
      layer: 'motion',
      description:
        'A helper library built on top of React Three Fiber that simplifies 3D scene setup and reusable effects.',
    },
    {
      title: 'ShaderGradient',
      layer: 'motion',
      description: 'The slowly moving gradient background.',
    },
    {
      title: 'WebGL',
      layer: 'motion',
      description:
        'The pink paint dripping down the contacts page, a shader drawn on a canvas.',
    },
    {
      title: 'tw-animate-css',
      layer: 'motion',
      description: 'Ready-made CSS animations for small entrances.',
    },
    {
      title: 'React Icons',
      layer: 'client',
      description:
        'Icon library integrated as React components to ensure consistency and scalability across the UI.',
    },
    {
      title: 'Lucide React',
      layer: 'client',
      description: 'Icons in the poster view and the tabs.',
    },
    {
      title: 'react-use-measure',
      layer: 'client',
      description:
        'Measures the tabs so their panel can animate to the right height.',
    },
    {
      title: 'clsx',
      layer: 'client',
      description: 'Composes conditional class names.',
    },
    {
      title: 'tailwind-merge',
      layer: 'client',
      description:
        'Resolves conflicting Tailwind classes in the shared components.',
    },
    {
      title: 'Cursify',
      layer: 'motion',
      description:
        'A custom animated cursor library used to add personality and interactivity to the user experience.',
    },
    {
      title: 'Aceternity UI',
      layer: 'motion',
      description: 'Animated components adapted from Aceternity UI.',
    },
    {
      title: 'Magic UI',
      layer: 'motion',
      description:
        'Animated text and background effects adapted from Magic UI.',
    },
    {
      title: 'hover.dev',
      layer: 'motion',
      description: 'Animated buttons and links adapted from hover.dev.',
    },
    {
      title: 'Cult UI',
      layer: 'client',
      description: 'Components adapted from Cult UI.',
    },
    {
      title: 'SparkUI',
      layer: 'client',
      description: 'Components adapted from SparkUI.',
    },
    {
      title: 'UI Layouts',
      layer: 'client',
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
