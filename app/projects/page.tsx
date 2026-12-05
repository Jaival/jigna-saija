import ProjectsComponent from '@/components/projects';
import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/app/shared-metadata';
import { projects, toSummary } from '@/lib/projects';

const description =
  'Architecture and interior projects by Jigna Saija in Ahmedabad — residences, offices, showrooms and more.';

export const metadata: Metadata = {
  title: 'Projects',
  description,
  openGraph: {
    ...sharedOpenGraph,
    url: '/projects',
    title: 'Projects | Jigna Saija',
    description,
  },
};

export default function Projects() {
  return (
    <div className="wrap pt-10 pb-24 md:pt-16 md:pb-32">
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Projects</h1>
      <ProjectsComponent projects={projects.map(toSummary)} />
    </div>
  );
}
