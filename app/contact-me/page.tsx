import ContactMeComponent from '@/components/contactMe';
import type { Metadata } from 'next';
import { sharedOpenGraph } from '@/app/shared-metadata';

const description =
  'Contact Jigna Saija, architect and interior designer in Ahmedabad.';

export const metadata: Metadata = {
  title: 'Contact',
  description,
  openGraph: {
    ...sharedOpenGraph,
    url: '/contact-me',
    title: 'Contact | Jigna Saija',
    description,
  },
};

export default function ContactMe() {
  return <ContactMeComponent />;
}
