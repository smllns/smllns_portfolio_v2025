import { portfolioItems } from '@/lib/projectsInfo';
import LenisWrapper from '@/components/LenisWrapper';
import ProjectFeatures from '@/components/projectSections/ProjectFeatures';
import ProjectOverview from '@/components/projectSections/ProjectOverview';
import { notFound } from 'next/navigation';
import PageWithLoader from '@/components/PageWithLoader';
import ProjectHero from '@/components/projectSections/ProjectHero';
import ProjectTechnologies from '@/components/projectSections/ProjectTechnologies';
import ProjectMore from '@/components/projectSections/ProjectMore';
import ProjectFacts from '@/components/projectSections/ProjectFacts';
import ProjectShowreel from '@/components/projectSections/ProjectShowreel';
import ProjectBehind from '@/components/projectSections/ProjectBehind';
import { routeColors } from '@/lib/routeColors';
import { projectIndex } from '@/lib/projectIndex';
import ScrollTopButton from '@/components/ScrollTopButton';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);
  return project ? { title: project.text } : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioItems.find((item) => item.slug === slug);
  if (!project) return notFound();
  const color = routeColors[`/portfolio/${slug}`];

  return (
    <LenisWrapper>
      <main className='min-h-dvh overflow-clip w-screen relative '>
        <PageWithLoader>
          <ProjectHero
            text={project.text}
            link={project.link}
            image={project.image}
            color={color}
          />
          <ProjectFacts
            color={color}
            name={project.text}
            tagline={project.tagline}
            year={project.year}
            type={project.type}
            platform={project.platform}
            link={project.link}
            code={project.code}
          />
          <ProjectOverview
            description={project.description}
            pics={project.aboutPics}
          />
          <ProjectShowreel
            video={project.video}
            mobileVideo={project.mobileVideo}
            note={project.videoNote}
          />
          <ProjectFeatures
            text={project.text}
            features={project.features}
            color={project.notesColor ?? color}
          />
          <ProjectBehind stories={project.behind} color={color} />
          <ProjectTechnologies
            technologies={project.technologies}
            serverTitle={project.serverTitle}
            serverWire={project.serverWire}
            color={color}
            brightColor={project.brightColor}
          />
          <ProjectMore projects={projectIndex(slug)} />
        </PageWithLoader>
        <ScrollTopButton color={color} />
      </main>
    </LenisWrapper>
  );
}
