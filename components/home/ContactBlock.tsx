import Link from 'next/link';
import { contact } from '@/data/data';

export function ContactBlock() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="wrap section-space border-t border-line"
    >
      <h2 id="contact-heading" className="text-[clamp(1.75rem,3.2vw,2.5rem)]">
        Planning a home or an office?
      </h2>

      <a
        href={`mailto:${contact.email}`}
        className="link-accent font-display mt-4 inline-block py-2 text-[clamp(1.25rem,3.6vw,2.75rem)] break-all sm:break-normal"
      >
        {contact.email}
      </a>

      <ul className="mt-8 flex flex-wrap gap-x-8">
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
