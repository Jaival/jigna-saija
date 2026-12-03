import Image from 'next/image';
import Link from 'next/link';
import { type Project, typeLabel } from '@/data/projects';

/** A 4:3 cover photo with the project name and "Type · Year" below it. */
export function ProjectCard({
  project,
  sizes,
}: {
  project: Project;
  /** The `sizes` attribute for the cover, matching the grid it sits in. */
  sizes: string;
}) {
  return (
    <Link href={`/projects/${project.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-ph">
        <Image
          src={project.images[0]!}
          alt={project.title}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 text-lg underline-offset-4 group-hover:underline">
        {project.title}
      </h3>
      <p className="meta">
        {typeLabel[project.type]} · {project.year}
      </p>
    </Link>
  );
}
