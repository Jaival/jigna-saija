import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { typeLabel } from '@/data/projects';
import { findProject, projects } from '@/lib/projects';
import ImageGallery from '@/components/gallery/ImageGallery';
import { sharedOpenGraph } from '@/app/shared-metadata';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    };
  }

  return {
    title: project.title,
    description: `${typeLabel[project.type]} project by Jigna Saija, architect and interior designer in Ahmedabad (${project.year}).`,
    openGraph: {
      ...sharedOpenGraph,
      url: `/projects/${project.id}`,
      title: `${project.title} | Jigna Saija`,
      images: [{ url: project.cover, alt: project.title }],
    },
  };
}

// Photo lists are read from disk at build time, so only built ids exist.
export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = findProject(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="wrap pt-10 pb-24 md:pt-16 md:pb-32">
      <Link
        href="/projects"
        className="link-quiet -ml-1 inline-flex min-h-11 items-center px-1"
      >
        ← All projects
      </Link>
      <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)]">
        {project.title}
      </h1>
      <p className="meta mt-3 mb-10 md:mb-14">
        {typeLabel[project.type]} · {project.year} · Ahmedabad
      </p>
      <ImageGallery
        title={project.title}
        imageUrls={project.images}
        coverName={`cover-${project.id}`}
      />
    </div>
  );
}
