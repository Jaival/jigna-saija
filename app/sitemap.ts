import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';

const baseUrl = 'https://jignasaija.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/projects',
    '/contact-me',
    ...projects.map((p) => `/projects/${p.id}`),
  ].map((path) => ({ url: `${baseUrl}${path}` }));
}
