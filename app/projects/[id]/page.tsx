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

  const description = project.location
    ? `${typeLabel[project.type]} project in ${project.location} by Jigna Saija, architect and interior designer in Ahmedabad (${project.year}).`
    : `${typeLabel[project.type]} project by Jigna Saija, architect and interior designer in Ahmedabad (${project.year}).`;

  return {
    title: project.title,
    description,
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

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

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
        {typeLabel[project.type]} · {project.year}
        {project.location ? ` · ${project.location}` : ''}
      </p>
      <ImageGallery
        title={project.title}
        imageUrls={project.images}
        coverName={`cover-${project.id}`}
      />

      <nav
        aria-label="More projects"
        data-reveal="rule"
        className="draft-rule mt-16 pt-10 md:mt-24 md:pt-12"
      >
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            {previousProject && (
              <Link
                href={`/projects/${previousProject.id}`}
                className="group inline-flex min-h-11 flex-col justify-center"
              >
                <span className="meta">← Previous project</span>
                <span className="font-display mt-1 text-xl underline-offset-4 group-hover:underline">
                  {previousProject.title}
                </span>
              </Link>
            )}
          </div>
          <div className="sm:text-right">
            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex min-h-11 flex-col justify-center sm:items-end"
              >
                <span className="meta">Next project →</span>
                <span className="font-display mt-1 text-xl underline-offset-4 group-hover:underline">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <Link
            href="/projects"
            className="link-quiet inline-flex min-h-11 items-center"
          >
            ← All {projects.length} projects
          </Link>
          <Link
            href="/contact-me"
            className="link-accent inline-flex min-h-11 items-center"
          >
            Planning a project? Get in touch →
          </Link>
        </div>
      </nav>
    </div>
  );
}
