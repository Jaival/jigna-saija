'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: '/contact-me', label: 'Contact' },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <header className="pt-[env(safe-area-inset-top,0px)]">
      <div className="wrap flex h-20 items-center justify-between gap-2 md:h-24">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
          <Logo
            title="JiiJ Designs, home"
            className="w-[88px] text-ink sm:w-36 md:w-40"
          />
        </Link>

        <nav aria-label="Main" className="flex items-center sm:gap-3">
          <ul className="flex items-center">
            {navLinks.map((link) => {
              const isActive =
                !link.href.includes('#') && pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-11 items-center px-1.5 text-[0.9375rem] underline-offset-[6px] sm:px-3 sm:text-base',
                      isActive
                        ? 'underline decoration-1'
                        : 'text-muted hover:text-ink',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle className="ml-1" />
        </nav>
      </div>
    </header>
  );
}
