'use client';

import {
  startTransition,
  useState,
  ViewTransition,
  type CSSProperties,
} from 'react';
import { typeLabel, type ProjectType } from '@/data/projects';
import type { ProjectSummary } from '@/lib/projects';
import { ProjectCard } from '@/components/ProjectCard';

type Filter = 'all' | ProjectType;

export default function ProjectsComponent({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const filters: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: projects.length },
    ...(['architecture', 'interior'] as const).map((type) => ({
      value: type,
      label: typeLabel[type],
      count: projects.filter((p) => p.type === type).length,
    })),
  ];
  const visible =
    filter === 'all' ? projects : projects.filter((p) => p.type === filter);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="mt-8 flex flex-wrap gap-3"
      >
        {filters.map(({ value, label, count }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => startTransition(() => setFilter(value))}
            className={`min-h-11 rounded-full border px-5 text-[0.9375rem] press ${
              filter === value
                ? 'border-ink bg-ink text-bg'
                : 'border-line text-ink hover:border-ink'
            }`}
          >
            {label} ({count})
          </button>
        ))}
      </div>

      <ViewTransition update="grid-fade" default="none">
        <ul className="mt-12 grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-x-8 gap-y-14">
          {visible.map((project, index) => (
            <li
              key={project.id}
              style={{ '--reveal-i': index % 3 } as CSSProperties}
            >
              <ProjectCard
                project={project}
                heading="h2"
                sizes="(min-width: 1422px) 405px, (min-width: 1100px) 30vw, (min-width: 768px) 45vw, 90vw"
              />
            </li>
          ))}
        </ul>
      </ViewTransition>
    </>
  );
}
