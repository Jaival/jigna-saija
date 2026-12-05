'use client';

import { useEffect } from 'react';

/**
 * Sets `data-revealed` on each `[data-reveal]` element when it scrolls into
 * view. globals.css hides those elements only once `.reveal-ready` is on
 * <html>, so without JavaScript, or with reduced motion, everything shows.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-revealed', '');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    // What is on screen when it appears shows at once: on first load that
    // stops a flash, after a navigation the page cross-fade already animates
    // it. Only content further down waits to scroll into view.
    const watch = (el: Element) => {
      if (el.hasAttribute('data-revealed')) return;
      const { top, bottom } = el.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) {
        el.setAttribute('data-revealed', '');
      } else {
        io.observe(el);
      }
    };
    document.querySelectorAll('[data-reveal]').forEach(watch);
    document.documentElement.classList.add('reveal-ready');

    // Pages after a navigation, and cards shown by the project filter.
    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches('[data-reveal]')) watch(node);
          node.querySelectorAll('[data-reveal]').forEach(watch);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
