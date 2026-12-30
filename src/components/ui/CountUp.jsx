import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView.js';
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery.js';

// Animated count-up, triggered once on scroll-into-view (UI-UX 4: "Numbers (stats)").
export default function CountUp({ end, suffix = '', duration = 1200, className = '' }) {
  const [ref, isInView] = useInView();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? end : 0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const start = performance.now();
    let frame;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(progress * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, end, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {value}{suffix}
    </span>
  );
}
