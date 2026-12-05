import { About } from '@/components/home/About';
import { ContactBlock } from '@/components/home/ContactBlock';
import { Hero } from '@/components/home/Hero';
import { Process } from '@/components/home/Process';
import { SelectedWork } from '@/components/home/SelectedWork';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  // The root layout's title.template only applies to child segments, and this
  // page shares the root segment, so the title is written out here.
  title: { absolute: 'Jigna Saija | Architect & Interior Designer, Ahmedabad' },
  description:
    'Jigna Saija designs homes, offices and interiors in Ahmedabad, and stays on each project from the first layout to the handover.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Process />
      <ContactBlock />
    </>
  );
}
