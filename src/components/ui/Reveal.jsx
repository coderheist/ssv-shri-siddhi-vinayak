import { m, useReducedMotion } from 'motion/react';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const EASE = [0.22, 1, 0.36, 1];

// Masked word-by-word headline reveal. Renders plain text under reduced motion.
export function SplitText({ text, className = '', as: Tag = 'span', delay = 0 }) {
  const reduce = useReducedMotion();
  if (reduce) return <Tag className={className}>{text}</Tag>;
  return (
    <Tag className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
          <m.span
            className="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: EASE, delay: delay + i * 0.06 }}
          >
            {w}&nbsp;
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

// Fade + rise once when scrolled into view.
export function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </m.div>
  );
}
