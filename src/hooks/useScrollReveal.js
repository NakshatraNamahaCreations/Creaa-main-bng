import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const elementRef = useRef(null);
  const hasRevealed = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observerOptions = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRevealed.current) {
            entry.target.classList.add('revealed');
            hasRevealed.current = true;
            if (options.once !== false) {
              observer.unobserve(entry.target);
            }
          } else if (!entry.isIntersecting && options.once === false) {
            entry.target.classList.remove('revealed');
            hasRevealed.current = false;
          }
        });
      },
      observerOptions
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [options.threshold, options.rootMargin, options.once]);

  return elementRef;
};

