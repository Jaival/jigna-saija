import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ProjectCard } from '@/components/ProjectCard';
import type { ProjectId } from '@/data/projects';
import { getProject, projects } from '@/lib/projects';

const SELECTED_IDS: ProjectId[] = [
  'shekhani-office',
  'noorani-residence',
  'bungalow-at-bopal',
  'farm-house',
];

export function SelectedWork() {
  const selected = SELECTED_IDS.map((id) => getProject(id));

  return (
    <section
      aria-labelledby="work-heading"
      data-reveal="rule"
      className="draft-rule wrap section-space"
    >
      <div
        data-reveal="up"
        className="flex flex-wrap items-baseline justify-between gap-4"
      >
        <h2 id="work-heading" className="text-[clamp(1.75rem,3.2vw,2.5rem)]">
          Selected work
        </h2>
        <Link
          href="/projects"
          className="link-accent inline-flex min-h-11 items-center"
        >
          All {projects.length} projects →
        </Link>
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-14 md:mt-14 md:grid-cols-2">
        {selected.map((project, index) => (
          <li
            key={project.id}
            style={{ '--reveal-i': index % 2 } as CSSProperties}
          >
            <ProjectCard
              project={project}
              sizes="(min-width: 1422px) 624px, (min-width: 768px) 45vw, 90vw"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
