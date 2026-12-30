import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Section from '../ui/Section.jsx';
import NumberedItem from '../ui/NumberedItem.jsx';
import { SplitText } from '../ui/Reveal.jsx';
import { IMAGES, srcSet } from '../../data/images.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const STEPS = [
  { title: 'Site', description: 'We visit and inspect the actual structure.' },
  { title: 'Requirement', description: 'We define what the system needs to withstand.' },
  { title: 'System', description: 'We select a complete system, not a single product.' },
  { title: 'Product', description: 'We supply the genuine, brand-approved system.' },
  { title: 'Application', description: 'Our trained crew installs it to specification.' },
  { title: 'Inspection', description: 'We check the finished work before we call it done.' },
];

const BADGE_TEXT = 'AUTHORIZED FOSROC DISTRIBUTOR · MATHURA · ';

export default function TechnicalApproach() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 768px)');
  const still = reduce || !wide;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <Section className="bg-card overflow-hidden">
      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <SplitText as="h2" text="How we get from problem to finished system" className="block font-display text-4xl md:text-5xl font-bold max-w-md text-balance" />
          <p className="text-secondary max-w-md mt-4 mb-10">Six steps, every time. Nothing skipped.</p>
          <div className="grid grid-cols-2 gap-8">
            {STEPS.map((step, i) => (
              <NumberedItem key={step.title} index={i + 1} title={step.title} description={step.description} />
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            <m.img
              src={IMAGES.roofMembrane.small}
              srcSet={srcSet(IMAGES.roofMembrane)}
              sizes="(min-width: 1024px) 45vw, 100vw"
              decoding="async"
              alt={IMAGES.roofMembrane.alt}
              loading="lazy"
              style={still ? undefined : { y, scale: 1.2 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
          </div>
          <div aria-hidden="true" className="absolute -left-6 -bottom-6 md:-left-10 md:-bottom-10 w-32 h-32 md:w-40 md:h-40 rounded-full bg-accent text-ink grid place-items-center shadow-xl">
            <m.svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" style={still ? undefined : { rotate }}>
              <defs><path id="ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text fontSize="8.5" fontWeight="700" fill="currentColor" letterSpacing="1.2">
                <textPath href="#ring">{BADGE_TEXT}</textPath>
              </text>
            </m.svg>
            <span className="font-display font-extrabold text-2xl">{'10+'}</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
