import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <div className="wrap pt-10 pb-24 md:pt-16 md:pb-32">
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Page not found</h1>
      <p className="mt-4 max-w-prose text-muted">
        This page may have moved or no longer exists.
      </p>
      <div className="mt-8 flex flex-col items-start gap-2">
        <Link
          href="/"
          className="link-accent inline-flex min-h-11 items-center"
        >
          Go to the home page
        </Link>
        <Link
          href="/projects"
          className="link-accent inline-flex min-h-11 items-center"
        >
          See all projects
        </Link>
      </div>
    </div>
  );
}
