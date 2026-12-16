// the alcove project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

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

export const alcove: ProjectInfo = {
  slug: 'alcove',
  serverTitle: 'One Vercel function',
  text: 'alcove',
  image: '/alcovemain.png',
  aboutPics: ['/alcoveabout2.jpg', '/alcoveabout1.jpg', '/alcoveabout3.jpg'],

  tagline: 'A home for the books you keep, and the stories that stay with you.',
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
        'The whole client, organized with Feature-Sliced Design layers so every page is built from shared, reusable pieces.',
    },
    {
      title: 'TypeScript',
      layer: 'client',
      description: 'Strict types across the client, the server and the tests.',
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
      description: 'Paces requests, so sign-ins and lookups can’t be hammered.',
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
      description: 'A consistent set of line icons across the whole interface.',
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
};
