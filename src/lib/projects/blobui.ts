// the blobui project page: facts, stories, features and stack
import type { BehindStory, ProjectInfo } from './types';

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

export const blobui: ProjectInfo = {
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
      description: 'Powers the Resizable component, panels you drag to resize.',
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
};
