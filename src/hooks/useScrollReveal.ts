import { useLayoutEffect } from 'react';

/** Reveals `[data-reveal]` elements inside `scope` as they scroll into view. Animation lives in styles.css. */
export function useScrollReveal(scope?: string) {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = scope ? document.querySelector(scope) : document;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-reveal-state', 'in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    const nodes = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    nodes.forEach((node) => {
      node.setAttribute('data-reveal-state', 'pending');
      observer.observe(node);
    });

    return () => {
      observer.disconnect();
      nodes.forEach((node) => node.removeAttribute('data-reveal-state'));
    };
  }, [scope]);
}
