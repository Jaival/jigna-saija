'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error caught by boundary:', error);
  }, [error]);

  return (
    <div className="wrap pt-10 pb-24 md:pt-16 md:pb-32">
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">
        This page could not be loaded
      </h1>
      <p className="mt-4 max-w-prose text-muted">
        The page did not load. Try again, or go back to the home page.
      </p>
      <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-8">
        <button
          type="button"
          onClick={reset}
          className="min-h-11 bg-ink px-6 text-bg press hover:opacity-90"
        >
          Try again
        </button>
        <Link href="/" className="link-quiet inline-flex min-h-11 items-center">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
