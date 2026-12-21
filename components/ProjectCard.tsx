import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { typeLabel } from '@/data/projects';
import type { ProjectSummary } from '@/lib/projects';

/** A 4:3 cover photo with the project name and "Type · Year" below it. */
export function ProjectCard({
  project,
  sizes,
  heading: Heading = 'h3',
  eager = false,
}: {
  project: ProjectSummary;
  /** The `sizes` attribute for the cover, matching the grid it sits in. */
  sizes: string;
  /** h2 where the grid sits directly under the page's h1. */
  heading?: 'h2' | 'h3';
  /** Eagerly load above-the-fold covers. */
  eager?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.id}`}
      data-reveal="up"
      className="group block"
    >
      <ViewTransition name={`cover-${project.id}`} share="morph" default="none">
        <div className="relative aspect-[4/3] overflow-hidden bg-ph">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            loading={eager ? 'eager' : undefined}
            sizes={sizes}
            className="card-zoom object-cover"
          />
        </div>
      </ViewTransition>
      <div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <Heading className="text-lg underline-offset-4 group-hover:underline">
            {project.title}
          </Heading>
          <span
            aria-hidden="true"
            className="text-accent transition-transform duration-300 ease-[var(--ease-out)] motion-safe:group-hover:translate-x-1.5"
          >
            →
          </span>
        </div>
        <p className="meta">
          {typeLabel[project.type]} · {project.year}
        </p>
      </div>
    </Link>
  );
}
