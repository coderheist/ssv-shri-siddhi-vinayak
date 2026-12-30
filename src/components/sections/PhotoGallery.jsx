import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Section from '../ui/Section.jsx';
import { SplitText } from '../ui/Reveal.jsx';
import { IMAGES, srcSet } from '../../data/images.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const SHOTS = [
  { ...IMAGES.siteInspection, tag: '01 Inspect' },
  { ...IMAGES.roofCrew, tag: '02 Prepare' },
  { ...IMAGES.terraceBrush, tag: '03 Apply' },
  { ...IMAGES.wallCoating, tag: '04 Coat' },
  { ...IMAGES.roofMembrane, tag: '05 Finish' },
];

function Card({ shot, i, progress, reduce }) {
  const y = useTransform(progress, [0, 1], [i % 2 ? 40 : -20, i % 2 ? -20 : 40]);
  return (
    <m.figure
      style={reduce ? undefined : { y }}
      initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group snap-start shrink-0 w-[72vw] sm:w-[44vw] lg:w-[26vw] relative rounded-lg overflow-hidden"
    >
      <img
        src={shot.small}
        srcSet={srcSet(shot)}
        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 44vw, 72vw"
        decoding="async"
        alt={shot.alt}
        loading="lazy"
        className="w-full aspect-[3/4] object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
      <figcaption className="absolute bottom-0 inset-x-0 p-4 text-dark-text">
        <span className="font-mono text-xs text-water-light">{shot.tag}</span>
        <span className="block text-sm mt-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">{shot.alt}</span>
      </figcaption>
    </m.figure>
  );
}

// Illustrative imagery of the waterproofing process. Swap in our own project
// photos by editing src/data/images.js.
export default function PhotoGallery() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <Section className="overflow-hidden">
      <SplitText as="h2" text="Waterproofing, step by step" className="block font-display text-4xl md:text-5xl font-bold max-w-2xl mb-10 text-balance" />
      <div ref={ref} className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-10 pt-6 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none]">
        {SHOTS.map((s, i) => (
          <Card key={s.tag} shot={s} i={i} progress={scrollYProgress} reduce={reduce || !wide} />
        ))}
      </div>
    </Section>
  );
}
