import { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { IMAGES, SUPPLY_SHOTS, srcSet } from '../../data/images.js';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery.js';

const STEPS = [
  { title: 'Consult', text: 'A site visit to inspect the problem and identify the real cause, not just the symptom.' },
  { title: 'Supply', text: 'We select and supply the genuine system matched to your substrate and exposure.' },
  { title: 'Apply', text: 'Our trained crew installs the system to manufacturer specification, with workmanship you can rely on.' },
];

function Photo({ img }) {
  return (
    <img
      src={img.small}
      srcSet={srcSet(img)}
      sizes="(min-width: 768px) 50vw, 100vw"
      alt={img.alt}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover"
    />
  );
}

function SupplyShots() {
  return (
    <div className="w-full h-full bg-[#0f2a44] hatch grid grid-cols-3 gap-3 p-4 md:p-6 place-content-center">
      {SUPPLY_SHOTS.map((src, i) => (
        <img key={src} src={src} alt="" loading="lazy" decoding="async" width="600" height="600" className={`w-full aspect-square object-contain rounded-md bg-white ${i === 1 ? 'md:-translate-y-6' : ''}`} />
      ))}
    </div>
  );
}

const VISUALS = [<Photo key="a" img={IMAGES.siteInspection} />, <SupplyShots key="b" />, <Photo key="c" img={IMAGES.wallCoating} />];

// Phones and reduced-motion users: a plain stacked list. No pinning, no scroll-linked work.
function StaticProcess() {
  return (
    <section className="bg-ink text-dark-text py-16">
      <div className="max-w-container mx-auto px-4">
        <p className="font-mono text-xs text-water-light mb-4">How it works</p>
        <h2 className="font-display text-3xl font-bold mb-8">Consult. Supply. Apply.</h2>
        <ol className="grid gap-10">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-white/10">{VISUALS[i]}</div>
              <span className="block font-mono text-xs text-water-light mt-4">Step {i + 1}</span>
              <h3 className="font-display text-3xl font-extrabold mt-1">{s.title}</h3>
              <p className="mt-2 text-dark-text/75 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Scroll-linked ranges must stay inside 0..1 and strictly increase; a negative
// or repeated offset makes the browser's scroll animation API throw and crashes
// the whole page on desktop.
const clamp01 = (n) => Math.min(1, Math.max(0, n));

function Step({ step, index, progress }) {
  const start = index / STEPS.length;
  const end = (index + 1) / STEPS.length;
  const first = index === 0;
  const last = index === STEPS.length - 1;
  const opacity = useTransform(
    progress,
    [clamp01(start - 0.05), clamp01(start + 0.05), clamp01(end - 0.05), clamp01(end)],
    [first ? 1 : 0.25, 1, 1, last ? 1 : 0.25]
  );
  return (
    <m.li style={{ opacity }} className="py-4 border-b border-white/10 last:border-0">
      <span className="font-mono text-xs text-water-light">Step {index + 1}</span>
      <h3 className="font-display text-5xl font-extrabold mt-1">{step.title}</h3>
      <p className="mt-2 text-dark-text/75 max-w-md text-lg leading-relaxed">{step.text}</p>
    </m.li>
  );
}

// Each panel wipes in over the previous one as the step comes into focus.
function Panel({ index, progress, children }) {
  const from = index / STEPS.length;
  const clip = useTransform(progress, [clamp01(from - 0.02), clamp01(from + 0.12)], ['inset(100% 0 0 0)', 'inset(0% 0 0 0)']);
  const scale = useTransform(progress, [clamp01(from), clamp01(from + 0.33)], [1.18, 1]);
  return (
    <m.div style={index === 0 ? { zIndex: index } : { clipPath: clip, zIndex: index }} className="absolute inset-0">
      <m.div style={{ scale }} className="absolute inset-0">{children}</m.div>
    </m.div>
  );
}

function PinnedProcess() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section ref={ref} className="relative bg-ink text-dark-text" style={{ height: '280vh' }}>
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="max-w-container mx-auto px-12 w-full grid grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-xs text-water-light mb-4">How it works</p>
            <h2 className="font-display text-4xl font-bold mb-6">Consult. Supply. Apply.</h2>
            <ol>
              {STEPS.map((s, i) => (
                <Step key={s.title} step={s} index={i} progress={scrollYProgress} />
              ))}
            </ol>
          </div>
          <div className="relative h-[min(28rem,60vh)] rounded-lg overflow-hidden border border-white/10">
            {VISUALS.map((v, i) => (
              <Panel key={i} index={i} progress={scrollYProgress}>{v}</Panel>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15 z-10">
              <m.span style={{ width: bar }} className="block h-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProcessScroll() {
  const wide = useMediaQuery('(min-width: 768px)');
  const reduce = usePrefersReducedMotion();
  return wide && !reduce ? <PinnedProcess /> : <StaticProcess />;
}
