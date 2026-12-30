import { useEffect, useRef, useState } from 'react';

// Lightweight IntersectionObserver hook for scroll reveals (TRD 7: avoid
// heavy JS animation libraries; drive CSS transitions with this instead).
export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
}
