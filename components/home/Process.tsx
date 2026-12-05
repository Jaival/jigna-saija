import type { CSSProperties } from 'react';
const steps = [
  {
    title: 'Layout options',
    text: 'Several floor-plan options, based on how you live or work.',
  },
  {
    title: 'Design concepts',
    text: 'A few design directions to choose from before the details are fixed.',
  },
  {
    title: '3D views',
    text: '3D views of the chosen concept, so you see the space before it is built.',
  },
  {
    title: 'Bill of quantities',
    text: 'A clear list of every material and quantity, with costs, before work starts.',
  },
  {
    title: 'Materials and site',
    text: 'Materials chosen within your budget, and the contractors coordinated on site.',
  },
];

export function Process() {
  return (
    <section
      aria-labelledby="process-heading"
      data-reveal="rule"
      className="draft-rule wrap section-space"
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <h2
          id="process-heading"
          data-reveal="up"
          className="text-[clamp(1.75rem,3.2vw,2.5rem)] md:col-span-4"
        >
          How a project runs
        </h2>

        <ol className="border-b border-line md:col-span-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal="up"
              style={{ '--reveal-i': index } as CSSProperties}
              className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-t border-line py-6 sm:grid-cols-[4rem_14rem_1fr] sm:gap-x-6"
            >
              <span className="meta tabular-nums" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg">{step.title}</h3>
              <p className="col-start-2 text-muted sm:col-start-3">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
