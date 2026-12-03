'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { cn } from '@/lib/utils';

/**
 * Light/dark switch. Both icons are always rendered and swapped with the
 * `dark:` variant, so the server markup is correct before next-themes has
 * resolved the theme and there is no hydration flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors duration-150 hover:border-ink [&_svg]:size-[18px]',
        className,
      )}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      aria-label="Switch between light and dark theme"
    >
      <Sun aria-hidden="true" strokeWidth={1.5} className="dark:hidden" />
      <Moon
        aria-hidden="true"
        strokeWidth={1.5}
        className="hidden dark:block"
      />
    </button>
  );
}
