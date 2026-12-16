// the shape of a project page
export type BehindStory = {
  title: string;
  image: string;
  focus?: string;
  problem: string;
  solution: string;
};

export type TechLayer = 'client' | 'motion' | 'server' | 'data' | 'tools';

export type ProjectInfo = {
  slug: string;
  text: string;
  image: string;
  aboutPics: string[];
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
