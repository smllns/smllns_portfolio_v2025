import { portfolioItems as homeOrder } from './portfolioItems';
import { portfolioItems as projects } from './projectsInfo';
import { routeColors } from './routeColors';

export type OtherProject = {
  link: string;
  name: string;
  number: string;
  type?: string;
  year?: string;
  image: string;
  color: string;
};

// Every project but the one being read, in the home page's order
export const otherProjects = (slug: string): OtherProject[] =>
  homeOrder
    .filter((item) => item.link !== `/portfolio/${slug}`)
    .flatMap((item, i) => {
      const project = projects.find(
        (p) => item.link === `/portfolio/${p.slug}`,
      );
      if (!project) return [];
      return {
        link: item.link,
        name: project.text,
        number: String(i + 1).padStart(2, '0'),
        type: project.type,
        year: project.year,
        image: project.image,
        color: routeColors[item.link],
      };
    });
