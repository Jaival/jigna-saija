import type { CSSProperties } from 'react';
import Link from 'next/link';
import { contact } from '@/data/data';

export function ContactBlock() {
  return (
    <section
      aria-labelledby="contact-heading"
      data-reveal="rule"
      className="draft-rule wrap section-space"
    >
      <h2
        id="contact-heading"
        data-reveal="up"
        className="text-[clamp(1.75rem,3.2vw,2.5rem)]"
      >
        Planning a home or an office?
      </h2>

      <a
        href={`mailto:${contact.email}`}
        data-reveal="up"
        style={{ '--reveal-i': 1 } as CSSProperties}
        className="link-accent font-display mt-4 inline-block py-2 text-[clamp(1.25rem,3.6vw,2.75rem)] break-all sm:break-normal"
      >
        {contact.email}
      </a>

      <ul
        data-reveal="up"
        style={{ '--reveal-i': 2 } as CSSProperties}
        className="mt-8 flex flex-wrap gap-x-8"
      >
        <li>
          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet inline-flex min-h-11 items-center"
          >
            Instagram
          </a>
        </li>
        <li>
          <a
            href={contact.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-quiet inline-flex min-h-11 items-center"
          >
            Facebook
          </a>
        </li>
        <li>
          <Link
            href="/contact-me"
            className="link-quiet inline-flex min-h-11 items-center"
          >
            Send a message
          </Link>
        </li>
      </ul>
    </section>
  );
}
