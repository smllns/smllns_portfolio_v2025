export type BehindStory = {
  title: string;
  image: string;
  focus?: string;
  problem: string;
  solution: string;
};

const alcoveBehind: BehindStory[] = [
  {
    title: "A sky of books that doesn't lag",
    image: '/alcoveabout1.jpg',
    problem:
      'Every book is a star you can drag and zoom. With hundreds of covers, Safari started to stutter.',
    solution:
      'Gave each book its own layer and dropped the slow drift animation. Now it pans smoothly in every browser.',
  },
  {
    title: 'Covers that fly between pages',
    image: '/alcovebehind2.jpg',
    problem:
      'With the View Transitions API, Safari dropped covers mid-flight and the page blinked.',
    solution:
      'Recorded the transitions in WebKit and checked them frame by frame until nothing blinked or jumped.',
  },
  {
    title: 'Polite to Open Library',
    image: '/alcovebehind3.jpg',
    problem:
      'Too many lookups at once, and Open Library blocked me for a while.',
    solution:
      'Moved every lookup to the server, paced it and cached the answers. Pages open faster and the service is never flooded.',
  },
];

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

const blobuiBehind: BehindStory[] = [
  {
    title: 'Lots of files for every component',
    image: '/blobuibehind1.jpg',
    problem:
      'Every component comes with its own files plus shared styles, tokens and utilities. That adds up to lots of files, and one long flat list of them was hard to make sense of.',
    solution:
      'Grouped the files by what they do: the component itself, global styles, utilities and shared code. Each file shows its size and length, can be copied or downloaded on its own, and a filter finds one by name.',
  },
  {
    title: 'A playground for every prop',
    image: '/blobuibehind2.jpg',
    problem:
      'A static example shows one look of a component, but each has sizes, orientations, states and options worth seeing.',
    solution:
      'Built a Try it playground for every component: controls for each prop change the live preview at once, the code can be shown and copied, and one click resets it all. Above it, states like hover and focus sit side by side.',
  },
  {
    title: 'Install it any way you like',
    image: '/blobuibehind3.jpg',
    focus: '50% 30%',
    problem:
      'Some people want a single terminal command, others would rather not touch a CLI at all.',
    solution:
      'The CLI asks once where things should go, then copies any component in with one command. There is also a manual way and a plain .zip download. Either way the files land in your own project, so everything can be changed to fit it.',
  },
];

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

export type TechLayer = 'client' | 'motion' | 'server' | 'data' | 'tools';

type ProjectInfo = {
  slug: string;
  text: string;
  image: string;
  aboutPics: string[];
  // shown under the hero; any of them can be left out
  tagline?: string;
  year?: string;
  type?: string;
  platform?: string;
  code?: string;
  video: string;
  mobileVideo?: string;
  videoNote?: string;
  notesColor?: string;
  brightColor?: string;
  behind: BehindStory[];
  description: string;
  link: string;
  features: { title: string; description?: string }[];
  technologies: {
    title: string;
    layer: TechLayer;
    description: string;
  }[];
  serverTitle?: string;
  serverWire?: string;
};

export const portfolioItems: ProjectInfo[] = [
  {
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
  },

  {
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
  },
  {
    slug: 'alcove',
    serverTitle: 'One Vercel function',
    text: 'alcove',
    image: '/alcovemain.png',
    aboutPics: ['/alcoveabout2.jpg', '/alcoveabout1.jpg', '/alcoveabout3.jpg'],

    tagline:
      'A home for the books you keep, and the stories that stay with you.',
    year: '2026',
    type: 'Social network for readers',
    platform: 'PWA, installable on phone and desktop',
    code: 'https://github.com/smllns/alcove',
    video: '/alcove-showreel.mp4',
    mobileVideo: '/alcove-phone.mp4',
    behind: alcoveBehind,
    videoNote:
      'A walk through the real app: the preloader, the 3D landing, the library as a sky of books, a book’s page, reading stats and a reader’s profile.',
    description:
      'alcove is a social network for book lovers: your library, what friends are reading, lists to share. I built it because Goodreads never felt like a place I wanted to spend time in. It also has what Goodreads doesn’t: Places, showing where each book lives at home, and much richer reading stats.',
    link: 'https://alcove-books.vercel.app/',
    features: [
      {
        title: 'Library as a Sky of Stars',
        description:
          'Every book is a star you can drag and zoom through, or switch to a grid or list. Covers fly from the shelf to the book’s page and back.',
      },
      {
        title: 'Reading Journal',
        description:
          'Mark books as reading, read or didn’t finish in a tap, track pages or percent, rate and review, keep every reread with its own dates, and note books lent to friends with a reminder when they’re due back.',
      },
      {
        title: 'Places',
        description:
          'Homes, rooms, bookcases and shelves drawn as an architectural section, so you always know where a book actually lives.',
      },
      {
        title: 'Extended Stats',
        description:
          'An almanac of your reading: books per month and year, a yearly goal, favourite writers, languages, decades, lengths, how books arrived.',
      },
      {
        title: 'Social',
        description:
          'Follow readers and see what they read in a feed, heart reviews, keep your own lists and save others’, share books, writers and lists by link, and choose who sees each part of your profile.',
      },
      {
        title: 'Book + Author Pages',
        description:
          'Data from Open Library, Wikidata and Wikipedia: editions, series, ratings blended with alcove’s own, a writer’s life and works on a timeline, quotes. Books readers add that Open Library lacks become alcove’s own catalogue for everyone.',
      },
      {
        title: 'Search, Import + Scanner',
        description:
          'One search for your shelves, readers, writers and the catalogue. Bring a library over from Goodreads or StoryGraph, export it as CSV, or add a book by scanning its barcode.',
      },
      {
        title: 'Installable App',
        description:
          'Works as a PWA with push notifications and an offline copy of your library. Open to guests, with link previews for every public page.',
      },
      {
        title: 'Themes + Accessibility',
        description:
          'Light and dark themes with a circular reveal, WCAG AA contrast in both, a 12px type floor, and every animation calmed down for prefers-reduced-motion.',
      },
    ],
    technologies: [
      {
        title: 'React 19',
        layer: 'client',
        description:
          'The whole client, organised with Feature-Sliced Design layers so every page is built from shared, reusable pieces.',
      },
      {
        title: 'TypeScript',
        layer: 'client',
        description:
          'Strict types across the client, the server and the tests.',
      },
      {
        title: 'Vite',
        layer: 'tools',
        description:
          'Fast builds and dev server for the single-page app, deployed as a static site on Vercel.',
      },
      {
        title: 'Tailwind CSS',
        layer: 'client',
        description:
          'Design tokens for both themes and utility styling throughout, with contrast and type-size checks in the test suite.',
      },
      {
        title: 'TanStack Query',
        layer: 'client',
        description:
          'Caching, optimistic updates and paging for every request, so the library feels instant.',
      },
      {
        title: 'React Router',
        layer: 'client',
        description:
          'Data routing with page-by-page scroll memory and transitions between pages.',
      },
      {
        title: 'Express',
        layer: 'server',
        description:
          'The REST API, running as one Vercel serverless function, with sessions and privacy rules.',
      },
      {
        title: 'MongoDB',
        layer: 'data',
        description:
          'The database for readers, their books, places, lists and reviews, and the cache for outside data.',
      },
      {
        title: 'Helmet',
        layer: 'server',
        description: 'Security headers on every response.',
      },
      {
        title: 'express-rate-limit',
        layer: 'server',
        description:
          'Paces requests, so sign-ins and lookups can’t be hammered.',
      },
      {
        title: 'cookie-parser',
        layer: 'server',
        description: 'Reads the session cookie that keeps readers signed in.',
      },
      {
        title: 'Vercel',
        layer: 'server',
        description:
          'Hosting for the static site and the API function, Vercel Blob for photos and covers, and Web Analytics.',
      },
      {
        title: 'Vercel Blob',
        layer: 'data',
        description:
          'Keeps the cover photos readers upload, one folder per reader.',
      },
      {
        title: 'Vercel Analytics',
        layer: 'client',
        description: 'Counts visits to the app.',
      },
      {
        title: 'Zod',
        layer: 'client',
        description:
          'Validates every request on the server and mirrors the same rules in the forms.',
      },
      {
        title: 'GSAP',
        layer: 'motion',
        description:
          'The preloader with covers filling the letters of the name, the landing entrance, modals, and books gliding between shelves.',
      },
      {
        title: 'Three.js',
        layer: 'motion',
        description:
          'Renders the 3D books floating on the landing page, with covers, grain and wear drawn on canvas.',
      },
      {
        title: 'React Three Fiber',
        layer: 'motion',
        description: 'Builds the 3D scene out of React components.',
      },
      {
        title: 'drei',
        layer: 'motion',
        description: 'Ready-made helpers that keep the 3D scene short.',
      },
      {
        title: 'View Transitions API',
        layer: 'motion',
        description:
          'Page turns, covers flying between shelf and page, and the circular theme reveal.',
      },
      {
        title: 'Open Library',
        layer: 'data',
        description:
          'Book and edition data, paced and cached so the service is never flooded.',
      },
      {
        title: 'Wikidata',
        layer: 'data',
        description: 'Facts about writers for their author pages.',
      },
      {
        title: 'Wikipedia',
        layer: 'data',
        description: 'Writers’ life stories for their author pages.',
      },
      {
        title: 'Wikiquote',
        layer: 'data',
        description: 'Quotes for the author pages.',
      },
      {
        title: 'Web Push',
        layer: 'server',
        description:
          'Notifications for likes, follows and requests, even when the app is closed.',
      },
      {
        title: 'Nodemailer',
        layer: 'server',
        description: 'Sends the password reset emails.',
      },
      {
        title: 'BarcodeDetector',
        layer: 'client',
        description:
          'Reads a book’s ISBN barcode straight from the phone camera, with a polyfill where the browser lacks it.',
      },
      {
        title: 'Lucide',
        layer: 'client',
        description:
          'A consistent set of line icons across the whole interface.',
      },
      {
        title: 'Vitest',
        layer: 'tools',
        description:
          'API tests against an in-memory MongoDB, plus the client’s logic and accessibility checks.',
      },
      {
        title: 'mongodb-memory-server',
        layer: 'tools',
        description: 'Gives every test run its own throwaway database.',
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
  },
  {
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
  },
  {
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
  },
  {
    slug: 'blobui',
    serverTitle: 'In the terminal',
    serverWire: 'installs',
    text: 'BlobUI',
    image: '/blobMain.png',
    aboutPics: ['/blobabout1.png', '/blobabout2.png', '/blobabout3.png'],
    tagline: 'A component library you own the source of.',
    year: '2026',
    type: 'Component library and CLI',
    platform: 'Web docs and npm',
    code: 'https://github.com/smllns/blobui',
    video: '/blobui-showreel.mp4',
    mobileVideo: '/blobui-phone.mp4',
    behind: blobuiBehind,
    videoNote:
      'A walk through the docs: the foundations, switching theme and accent, and component pages with live examples and their props.',
    description:
      'BlobUI is a modern and visually engaging component library designed for developers seeking a unique and playful UI experience. It features a collection of reusable components with smooth animations and customizable styles.',
    link: 'https://blobui-eta.vercel.app',

    features: [
      {
        title: 'Copy-Paste Component Architecture',
        description:
          'Install individual React components directly into your project instead of relying on a pre-built package. You own the source code and can modify, extend, or customize every component.',
      },
      {
        title: 'Custom CLI + Component Registry',
        description:
          'Manage your UI components from the command line — initialize your project, add or remove components, inspect component details, and check your setup with built-in diagnostics.',
      },
      {
        title: 'Flexible Design Token System',
        description:
          'A three-layer design token architecture separates palette primitives, semantic tokens, and Tailwind utilities, keeping components theme-independent and easy to customize.',
      },
      {
        title: 'Dynamic Theming + Accent Colors',
        description:
          'Switch between light and dark themes and choose from four interchangeable accent palettes. Semantic tokens keep colors consistent across components without rewriting their styles.',
      },
      {
        title: 'Accessible Components + Primitives',
        description:
          'Build accessible interfaces with reusable React components powered by Radix UI primitives, with support for keyboard interaction and consistent interaction patterns.',
      },
      {
        title: 'TypeScript-First Components',
        description:
          'Built with React and TypeScript, with component APIs, types, and styles organized into focused files for better readability, maintainability, and customization.',
      },
      {
        title: 'Built-in Animations',
        description:
          'Bring interfaces to life with integrated GSAP animations and reusable animation hooks, without having to build every interaction from scratch.',
      },
      {
        title: 'Automatic Dependency Management',
        description:
          'The CLI automatically installs required npm packages, shared utilities, hooks, and registry dependencies, so each component comes with the files it needs to work.',
      },
      {
        title: 'Developer-Friendly Tooling',
        description:
          'Configure project aliases, preview component metadata, safely handle existing files, and validate your project setup with commands designed to streamline development.',
      },
    ],
    technologies: [
      {
        title: 'React 19',
        layer: 'client',
        description:
          'The components themselves, each with a clearly defined API.',
      },
      {
        title: 'TypeScript',
        layer: 'client',
        description: 'Types for every component API.',
      },
      {
        title: 'Tailwind CSS 4',
        layer: 'client',
        description:
          'Utility-first styling powered by a custom semantic design token system, enabling consistent styling, flexible theming, and easy customization.',
      },
      {
        title: 'React Router',
        layer: 'client',
        description: 'Routes for the docs site, a page for every component.',
      },
      {
        title: 'Custom CLI (Node.js + TypeScript)',
        layer: 'server',
        description:
          'A command-line tool built from scratch to initialize projects, install and remove components, manage dependencies, inspect component metadata, and diagnose project configuration.',
      },
      {
        title: 'Component Registry',
        layer: 'data',
        description:
          'A registry-based distribution system that stores component source files, metadata, dependencies, and installation requirements, allowing developers to install only the components they need.',
      },
      {
        title: 'Radix UI',
        layer: 'client',
        description:
          'Accessible, unstyled primitives used to build interactive components such as dialogs, dropdown menus, tooltips, accordions, and popovers.',
      },
      {
        title: 'react-resizable-panels',
        layer: 'client',
        description:
          'Powers the Resizable component, panels you drag to resize.',
      },
      {
        title: 'GSAP',
        layer: 'motion',
        description:
          'Animation library used to create smooth, customizable motion and interactive component transitions.',
      },
      {
        title: 'Design Tokens & Dynamic Theming',
        layer: 'client',
        description:
          'A three-layer token architecture separating palette primitives, semantic tokens, and Tailwind utilities, with support for light and dark themes and interchangeable accent palettes.',
      },
      {
        title: 'CVA',
        layer: 'client',
        description: 'Manages component variants.',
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
        title: 'Commander',
        layer: 'server',
        description: 'Defines the CLI’s commands and options.',
      },
      {
        title: 'Prompts',
        layer: 'server',
        description: 'Interactive questions in the terminal.',
      },
      {
        title: 'Execa',
        layer: 'server',
        description: 'Runs installs and other processes from the CLI.',
      },
      {
        title: 'jsonc-parser',
        layer: 'server',
        description:
          'Lets the CLI add the @ alias to tsconfig without losing its comments.',
      },
      {
        title: 'JSZip',
        layer: 'client',
        description:
          'Generates ZIP archives from component source files, allowing multiple files to be bundled together for convenient downloading and distribution.',
      },
      {
        title: 'Vite',
        layer: 'tools',
        description:
          'Development server and build tooling for the React-based documentation and component playground.',
      },
      {
        title: 'fast-levenshtein',
        layer: 'server',
        description:
          'Enables typo-tolerant command suggestions by calculating the similarity between strings, helping developers find the right component or command when they make a typo.',
      },
      {
        title: 'Picocolors',
        layer: 'server',
        description:
          'Adds lightweight, colored terminal output to the CLI, making command results, status messages, and error feedback easier to scan and understand.',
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
  },
];
