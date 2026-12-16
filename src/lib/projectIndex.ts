// the project list for the home page and "Other projects"
import { portfolioItems as projects } from './projectsInfo';
import { routeColors } from './routeColors';

const projectOrder = [
  '/portfolio/lunera',
  '/portfolio/alcove',
  '/portfolio/blobui',
  '/portfolio/film-club',
  '/portfolio/fe-interview-hub',
  '/portfolio/crumb-bakery',
];

export type IndexedProject = {
  link: string;
  name: string;
  number: string;
  type?: string;
  year?: string;
  image: string;
  color: string;
};

// numbered projects, optionally without the current one
export const projectIndex = (skip?: string): IndexedProject[] =>
  projectOrder
    .filter((link) => link !== `/portfolio/${skip}`)
    .flatMap((link, i) => {
      const project = projects.find((p) => link === `/portfolio/${p.slug}`);
      if (!project) return [];
      return {
        link,
        name: project.text,
        number: String(i + 1).padStart(2, '0'),
        type: project.type,
        year: project.year,
        image: project.image,
        color: routeColors[link],
      };
    });
