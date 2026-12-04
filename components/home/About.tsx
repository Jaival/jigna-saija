import Image from 'next/image';

/**
 * A client's own words, shown under the About text. Leave it null until a
 * real quote and the client's permission are in hand; nothing renders then.
 */
const clientQuote = null as { text: string; name: string } | null;

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-reveal="rule"
      className="draft-rule wrap section-space scroll-mt-8"
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div
          data-reveal="up"
          className="relative aspect-[4/5] max-w-md overflow-hidden bg-ph md:col-span-5 md:max-w-none"
        >
          <Image
            src="/images/jignasaija.jpg"
            alt="Jigna Saija"
            fill
            sizes="(min-width: 1422px) 512px, (min-width: 768px) 37vw, 90vw"
            className="card-zoom object-cover"
          />
        </div>

        <div
          data-reveal="up"
          className="md:col-span-6 md:col-start-7 md:self-center"
        >
          <h2 id="about-heading" className="text-[clamp(1.75rem,3.2vw,2.5rem)]">
            About
          </h2>
          <div className="mt-6 max-w-[38rem] space-y-5">
            <p>
              I&apos;m Jigna Saija, an architect and interior designer in
              Ahmedabad. For over 20 years I have designed homes, offices and
              shops: both the buildings and the interiors inside them.
            </p>
            <p>
              I stay on each project from the first layout to the handover. You
              see options before you decide, you get a clear bill of quantities,
              and the materials are chosen to fit your budget.
            </p>
            <p>
              On site, I coordinate the contractors, so you deal with one person
              from start to finish.
            </p>
          </div>

          {clientQuote && (
            <figure className="mt-10 border-l border-line pl-6">
              <blockquote className="font-display text-xl leading-snug">
                “{clientQuote.text}”
              </blockquote>
              <figcaption className="meta mt-3">{clientQuote.name}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
