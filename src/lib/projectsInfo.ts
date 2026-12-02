export const portfolioItems = [
  {
    slug: 'lunera',
    text: 'Lunera',
    image: '/luneramain2.png',
    aboutPics: ['/lunabout1.png', '/lunabout2.png', '/lunabout3.png'],
    description:
      'Lunera is a sleek and minimalistic website for a creative design agency. Built with a focus on visual storytelling and smooth motion, it combines elegant typography, dynamic layouts, and seamless transitions to showcase the agency’s portfolio in an immersive way.',
    link: 'https://lunera.studio/',
    more: ['/portfolio/alcove', '/portfolio/blobui'],
    moreImgs: ['/alcovemain.png', '/blobMain.png'],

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
        description:
          'A React-based framework used to build a fast, SEO-friendly, and server-side rendered front-end for the Lunera website.',
      },
      {
        title: 'TypeScript',
        description:
          'Ensures type safety, better maintainability, and reduces runtime errors during development.',
      },
      {
        title: 'Tailwind CSS',
        description:
          'A utility-first CSS framework used to create responsive, modern layouts with clean and consistent styling.',
      },
      {
        title: 'tw-animate-css',
        description:
          'A Tailwind plugin providing prebuilt CSS animations for smooth transitions and visual effects.',
      },
      {
        title: 'Framer Motion',
        description:
          'A powerful animation library used for smooth transitions, page animations, and interactive motion effects.',
      },
      {
        title: 'Lucide React',
        description:
          'A modern icon library offering customizable, scalable SVG icons integrated directly as React components.',
      },
      {
        title: 'Next Themes',
        description:
          'Used for implementing light and dark modes and managing global theme state across the site.',
      },
      {
        title: '@theme-toggles/react',
        description:
          'Provides animated, accessible theme toggle components for switching between color modes.',
      },
      {
        title: 'Sonner',
        description:
          'A toast/notification library used to display non-intrusive user feedback messages.',
      },
      {
        title: 'React Wavify',
        description:
          'Creates dynamic, animated wave shapes for decorative UI elements and smooth visual flow.',
      },
      {
        title: 'Clsx',
        description:
          'Utility for conditionally joining class names in React components.',
      },
      {
        title: 'class-variance-authority',
        description:
          'A library for managing variant-based class names, improving component reusability.',
      },
      {
        title: 'tailwind-merge',
        description:
          'Utility that intelligently merges Tailwind CSS classes, preventing conflicts and redundancy.',
      },
    ],
  },

  {
    slug: 'film-club',
    text: 'Film Club',
    image: '/filmmain.png',
    aboutPics: ['/filmabout1.png', '/filmabout2.png', '/filmabout3.png'],
    description:
      'Film Club is a personal movie collection site where users can explore curated film lists with striking visuals. Designed for film enthusiasts, it offers interactive transitions, poster galleries, and a cinematic atmosphere inspired by classic and modern cinema.',
    link: 'https://smllns-film-club.vercel.app/',
    more: ['/portfolio/alcove', '/portfolio/blobui'],
    moreImgs: ['/alcovemain.png', '/blobMain.png'],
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
        description:
          'A React-based framework used for building an interactive, server-side rendered front-end with optimized routing and performance.',
      },
      {
        title: 'TypeScript',
        description:
          'Provides type safety and better code maintainability, reducing runtime errors during development.',
      },
      {
        title: 'Tailwind CSS',
        description:
          'A utility-first CSS framework enabling rapid creation of responsive and visually consistent user interfaces.',
      },
      {
        title: 'PapaParse',
        description:
          'A CSV parsing library used to efficiently import and manage large datasets, such as movie lists.',
      },
      {
        title: 'TMDb API',
        description:
          'Integrated for fetching external movie posters, ratings, and metadata to enrich the film library experience.',
      },
      {
        title: 'MongoDB',
        description:
          'Used as a caching layer to store movie metadata and poster URLs, improving performance and reducing external API calls.',
      },
      {
        title: 'Framer Motion',
        description:
          'A modern animation library for smooth transitions and microinteractions across UI components.',
      },
      {
        title: 'GSAP',
        description:
          'Used for advanced motion design, scroll-based effects, and custom animations throughout the site.',
      },
      {
        title: 'Lenis',
        description:
          'Provides a smooth scrolling experience, creating a polished and immersive user flow.',
      },
      {
        title: 'React Three Fiber',
        description:
          'A React renderer for Three.js used to create 3D backgrounds and visual effects.',
      },
      {
        title: '@react-three/drei',
        description:
          'A helper library built on top of React Three Fiber that simplifies 3D scene setup and reusable effects.',
      },
      {
        title: 'React Icons',
        description:
          'Icon library integrated as React components to ensure consistency and scalability across the UI.',
      },
      {
        title: 'Cursify',
        description:
          'A custom animated cursor library used to add personality and interactivity to the user experience.',
      },
      {
        title: 'UI Libraries Collection',
        description:
          'Includes hover.dev, Cult UI, Magic UI, Aceternity UI, SparkUI, and UI Layouts — utilized for prebuilt components and layout inspiration to speed up development.',
      },
    ],
  },
  {
    slug: 'alcove',
    text: 'alcove',
    image: '/alcovemain.png',
    aboutPics: ['/alcoveabout2.jpg', '/alcoveabout1.jpg', '/alcoveabout3.jpg'],
    more: ['/portfolio/blobui', '/portfolio/lunera'],
    moreImgs: ['/blobMain.png', '/luneramain2.png'],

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
        description:
          'The whole client, organised with Feature-Sliced Design layers so every page is built from shared, reusable pieces.',
      },
      {
        title: 'TypeScript',
        description:
          'Strict types across the client, the server and the tests.',
      },
      {
        title: 'Vite',
        description:
          'Fast builds and dev server for the single-page app, deployed as a static site on Vercel.',
      },
      {
        title: 'Tailwind CSS',
        description:
          'Design tokens for both themes and utility styling throughout, with contrast and type-size checks in the test suite.',
      },
      {
        title: 'TanStack Query',
        description:
          'Caching, optimistic updates and paging for every request, so the library feels instant.',
      },
      {
        title: 'React Router',
        description:
          'Data routing with page-by-page scroll memory and transitions between pages.',
      },
      {
        title: 'Express & MongoDB',
        description:
          'A REST API running as one Vercel serverless function, with sessions, privacy rules and a cache for outside data.',
      },
      {
        title: 'Helmet & express-rate-limit',
        description:
          'Security headers on every response and paced requests, so sign-ins and lookups can’t be hammered.',
      },
      {
        title: 'Vercel',
        description:
          'Hosting for the static site and the API function, Vercel Blob for photos and covers, and Web Analytics.',
      },
      {
        title: 'Zod',
        description:
          'Validates every request on the server and mirrors the same rules in the forms.',
      },
      {
        title: 'GSAP',
        description:
          'The preloader with covers filling the letters of the name, the landing entrance, modals, and books gliding between shelves.',
      },
      {
        title: 'Three.js, React Three Fiber & drei',
        description:
          'The 3D books floating on the landing page, with covers, grain and wear drawn on canvas.',
      },
      {
        title: 'View Transitions API',
        description:
          'Page turns, covers flying between shelf and page, and the circular theme reveal.',
      },
      {
        title: 'Open Library, Wikidata & Wikipedia',
        description:
          'Book, edition and author data, paced and cached so the outside services are never flooded.',
      },
      {
        title: 'Web Push & Nodemailer',
        description:
          'Notifications for likes and follows, and password reset by email.',
      },
      {
        title: 'BarcodeDetector',
        description:
          'Reads a book’s ISBN barcode straight from the phone camera, with a polyfill where the browser lacks it.',
      },
      {
        title: 'Lucide',
        description:
          'A consistent set of line icons across the whole interface.',
      },
      {
        title: 'Vitest',
        description:
          'API tests against an in-memory MongoDB, plus the client’s logic and accessibility checks.',
      },
      {
        title: 'ESLint & Prettier',
        description:
          'Keep the code consistent and catch mistakes before they ship.',
      },
    ],
  },
  {
    slug: 'crumb-bakery',
    text: 'Crumb Bakery',
    image: '/crumb.png',
    aboutPics: ['/crumbabout1.png', '/crumbabout2.png', '/crumbabout3.png'],
    more: ['/portfolio/alcove', '/portfolio/blobui'],
    moreImgs: ['/alcovemain.png', '/blobMain.png'],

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
        title: 'Next.js + React',
        description:
          'Framework and library used to build a performant, modern, and interactive bakery website with server-side rendering and routing.',
      },
      {
        title: 'TypeScript',
        description:
          'Adds type safety and improves code maintainability throughout the project.',
      },
      {
        title: 'Tailwind CSS',
        description:
          'Utility-first CSS framework used for building a clean, responsive, and cohesive design system.',
      },
      {
        title: 'next-intl',
        description:
          'Handles multilingual support, enabling seamless language switching across the site.',
      },
      {
        title: 'GSAP',
        description:
          'Animation library used to create engaging transitions, scroll effects, and dynamic motion throughout the UI.',
      },
      {
        title: 'Lenis',
        description:
          'Provides smooth scrolling and a refined browsing experience for users.',
      },
      {
        title: '@react-three/fiber + drei + three.js',
        description:
          'Used to implement 3D decorative and interactive elements, bringing depth and visual flair to the design.',
      },
      {
        title: 'React Wavify',
        description:
          'Creates animated wave backgrounds for soft, organic motion effects.',
      },
      {
        title: 'React Icons',
        description:
          'Provides scalable and consistent icons across the user interface.',
      },
    ],
  },
  {
    slug: 'fe-interview-hub',
    text: 'FE Interview Hub',
    image: '/femain2.png',
    aboutPics: ['/feabout1.png', '/feabout2.png', '/feabout3.png'],
    description:
      'FE Interview Hub is a resource platform for frontend developers preparing for interviews. It contains a curated collection of questions and answers, organized by topics, to help developers get ready for technical interviews.',
    link: 'https://fe-interview-hub.vercel.app/',
    more: ['/portfolio/alcove', '/portfolio/blobui'],
    moreImgs: ['/alcovemain.png', '/blobMain.png'],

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
        title: 'React (Next.js) + TypeScript',
        description:
          'Core framework and language for building a performant, type-safe front-end with server-side rendering and routing.',
      },
      {
        title: 'Tailwind CSS',
        description:
          'Utility-first CSS framework used for consistent, responsive, and easily maintainable styling.',
      },
      {
        title: 'Notion API',
        description:
          'Used as a lightweight CMS to store and manage all interview questions and answers.',
      },
      {
        title: 'Supabase',
        description:
          'Handles authentication and stores user favorites securely with a PostgreSQL backend.',
      },
      {
        title: 'React Hook Form + Zod',
        description:
          'Used for efficient and type-safe form handling and validation in registration and login flows.',
      },
      {
        title: 'Lucide React',
        description:
          'Icon library providing clean and consistent SVG icons across the UI.',
      },
      {
        title: 'React Hot Toast',
        description:
          'Displays non-intrusive toast notifications for user feedback and system messages.',
      },
      {
        title: 'React Syntax Highlighter',
        description:
          'Renders formatted code snippets within interview answers for better readability.',
      },
      {
        title: 'Radix UI',
        description:
          'Provides accessible, composable primitives for building modals, drawers, and other interactive components.',
      },
      {
        title: 'next-pwa',
        description:
          'Enables full Progressive Web App capabilities, including offline access and installability.',
      },
      {
        title: 'Nodemailer',
        description:
          'Handles sending feedback submissions via email directly from the site.',
      },
      {
        title: 'Framer Motion',
        description:
          'Used to create smooth page transitions and interactive animations throughout the app.',
      },
      {
        title: '@react-three/fiber + OGL',
        description:
          'Powerful libraries for rendering custom 3D scenes and animated background effects.',
      },
      {
        title: 'UI Inspirations',
        description:
          'Design ideas and components adapted from React Bits, Magic UI, and UI Layouts to enhance usability and aesthetics.',
      },
    ],
  },
  {
    slug: 'blobui',
    text: 'BlobUI',
    image: '/blobMain.png',
    aboutPics: ['/blobabout1.png', '/blobabout2.png', '/blobabout3.png'],
    description:
      'BlobUI is a modern and visually engaging component library designed for developers seeking a unique and playful UI experience. It features a collection of reusable components with smooth animations and customizable styles.',
    link: 'https://blobui-eta.vercel.app',
    more: ['/portfolio/alcove', '/portfolio/film-club'],
    moreImgs: ['/alcovemain.png', '/filmabout2.png'],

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
        title: 'React 19 + TypeScript',
        description:
          'Core technologies for building reusable, type-safe UI components with clearly defined APIs and maintainable component architecture.',
      },
      {
        title: 'Tailwind CSS 4',
        description:
          'Utility-first styling powered by a custom semantic design token system, enabling consistent styling, flexible theming, and easy customization.',
      },
      {
        title: 'Custom CLI (Node.js + TypeScript)',
        description:
          'A command-line tool built from scratch to initialize projects, install and remove components, manage dependencies, inspect component metadata, and diagnose project configuration.',
      },
      {
        title: 'Component Registry',
        description:
          'A registry-based distribution system that stores component source files, metadata, dependencies, and installation requirements, allowing developers to install only the components they need.',
      },
      {
        title: 'Radix UI',
        description:
          'Accessible, unstyled primitives used to build interactive components such as dialogs, dropdown menus, tooltips, accordions, and popovers.',
      },
      {
        title: 'GSAP',
        description:
          'Animation library used to create smooth, customizable motion and interactive component transitions.',
      },
      {
        title: 'Design Tokens & Dynamic Theming',
        description:
          'A three-layer token architecture separating palette primitives, semantic tokens, and Tailwind utilities, with support for light and dark themes and interchangeable accent palettes.',
      },
      {
        title: 'CVA, clsx + tailwind-merge',
        description:
          'Utilities for managing component variants, composing conditional class names, and resolving conflicting Tailwind CSS classes.',
      },
      {
        title: 'Commander, Prompts + Execa',
        description:
          'CLI tooling for defining commands and options, creating interactive terminal prompts, and executing system processes.',
      },
      {
        title: 'JSZip',
        description:
          'Generates ZIP archives from component source files, allowing multiple files to be bundled together for convenient downloading and distribution.',
      },
      {
        title: 'Vite',
        description:
          'Development server and build tooling for the React-based documentation and component playground.',
      },
      {
        title: 'fast-levenshtein',
        description:
          'Enables typo-tolerant command suggestions by calculating the similarity between strings, helping developers find the right component or command when they make a typo.',
      },
      {
        title: 'Picocolors',
        description:
          'Adds lightweight, colored terminal output to the CLI, making command results, status messages, and error feedback easier to scan and understand.',
      },
    ],
  },
];
