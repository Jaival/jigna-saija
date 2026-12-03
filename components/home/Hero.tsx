import Image from 'next/image';
import Link from 'next/link';
import { getProject, typeLabel } from '@/data/projects';

const HERO_PROJECT_ID = 'avdheshbhai-bungalow';

export function Hero() {
  const project = getProject(HERO_PROJECT_ID)!;

  return (
    <section className="hero-fade wrap pt-10 pb-[clamp(5rem,11vw,10rem)] md:pt-16">
      <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <h1 className="text-[clamp(2.25rem,5.2vw,4.25rem)] md:col-span-8">
          Homes, offices and interiors — designed and seen through to the last
          detail.
        </h1>
        <p className="meta max-w-xs md:col-span-4 md:justify-self-end md:pb-2">
          Architect &amp; interior designer in Ahmedabad. Practising for over 20
          years.
        </p>
      </div>

      <figure className="mt-12 md:mt-16">
        <Link href={`/projects/${project.id}`} className="block">
          <div className="relative h-[clamp(280px,46vw,620px)] overflow-hidden bg-ph">
            <Image
              src={project.images[0]!}
              alt={`${project.title}, exterior`}
              fill
              priority
              quality={90}
              sizes="(min-width: 1422px) 1280px, 90vw"
              className="object-cover"
            />
          </div>
        </Link>
        <figcaption className="meta mt-3 flex justify-between gap-4">
          <Link
            href={`/projects/${project.id}`}
            className="link-quiet text-ink"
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
