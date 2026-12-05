import Image from 'next/image';
import Link from 'next/link';
import { typeLabel, type ProjectId } from '@/data/projects';
import { getProject } from '@/lib/projects';

const HERO_PROJECT_ID: ProjectId = 'avdheshbhai-bungalow';

export function Hero() {
  const project = getProject(HERO_PROJECT_ID);

  return (
    <section className="wrap pt-10 pb-[clamp(5rem,11vw,10rem)] md:pt-16">
      <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <div className="overflow-hidden pb-1 md:col-span-8">
          <h1 className="hero-rise text-[clamp(2.25rem,5.2vw,4.25rem)]">
            Homes, offices and interiors — designed and seen through to the last
            detail.
          </h1>
        </div>
        <p className="hero-in meta max-w-xs md:col-span-4 md:justify-self-end md:pb-2">
          Architect &amp; interior designer in Ahmedabad. Practising for over 20
          years.
        </p>
      </div>

      <figure className="mt-12 md:mt-16">
        <Link href={`/projects/${project.id}`} className="block">
          <div className="hero-photo relative h-[clamp(280px,46vw,620px)] overflow-hidden bg-ph">
            <Image
              src={project.cover}
              alt={`${project.title}, exterior`}
              fill
              priority
              sizes="(min-width: 1422px) 1280px, 90vw"
              className="object-cover"
            />
          </div>
        </Link>
        <figcaption className="hero-in meta mt-3 flex justify-between gap-4">
          <Link
            href={`/projects/${project.id}`}
            className="link-quiet py-0.5 text-ink"
          >
            {project.title}
          </Link>
          <span>
            {typeLabel[project.type]} · {project.year}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
