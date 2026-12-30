import { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import Button from '../ui/Button.jsx';
import { SplitText, Reveal } from '../ui/Reveal.jsx';
import { useFindMySolution } from '../../context/FindMySolutionContext.jsx';
import { track } from '../../lib/analytics.js';
import { IMAGES, srcSet } from '../../data/images.js';

// `fix` names the service that solves each problem; the photo is illustrative site work.
const PROBLEMS = [
  { id: 'roof', title: 'Retaining wall & roof leakage', description: 'Water seeping through retaining walls or the roof slab during monsoon.', problemType: 'retaining_wall_leakage', fix: 'Waterproofing', slug: 'waterproofing', image: IMAGES.terraceBrush },
  { id: 'basement', title: 'Basement dampness', description: 'Persistent damp patches or seepage in below-ground structures.', problemType: 'basement_leakage', fix: 'Waterproofing', slug: 'waterproofing', image: IMAGES.siteInspection },
  { id: 'bathroom', title: 'Bathroom & wet-area leaks', description: 'Water tracking into adjacent rooms or the floor below.', problemType: 'bathroom_leakage', fix: 'Waterproofing', slug: 'waterproofing', image: IMAGES.wallCoating },
  { id: 'cracks', title: 'Concrete cracks & spalling', description: 'Visible cracks, honeycombing, or exposed reinforcement.', problemType: 'concrete_cracks', fix: 'Concrete repair', slug: 'concrete-repair', image: IMAGES.roofCrew },
  { id: 'tank', title: 'Swimming pool & tank leaks', description: 'Water loss or seepage from pools, and overhead or underground tanks.', problemType: 'tank_leakage', fix: 'Tank waterproofing', slug: 'tank-waterproofing', image: IMAGES.roofMembrane },
  { id: 'other', title: "Not sure what's wrong", description: "We'll inspect the site and diagnose the actual cause.", problemType: 'other', fix: 'Site visit', slug: null, image: IMAGES.siteInspection },
];

export default function ProblemGrid() {
  const { open } = useFindMySolution();
  const [activeId, setActiveId] = useState('roof');
  const active = PROBLEMS.find((p) => p.id === activeId);

  function start(p) {
    track('find_solution_open', { where: 'problem_picker', problem: p.id });
    open({ problemType: p.problemType });
  }

  return (
    <Section>
      <SplitText as="h2" text="Where is it hurting?" className="block font-display text-4xl md:text-5xl font-bold max-w-xl" />
      <Reveal delay={0.15}>
        <p className="text-secondary max-w-xl mt-4 mb-12">Pick the closest match. We start your site assessment from there.</p>
      </Reveal>

      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-stretch">
        <ul className="grid gap-2 content-start" role="tablist" aria-label="Problems">
          {PROBLEMS.map((p) => {
            const on = p.id === activeId;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onMouseEnter={() => setActiveId(p.id)}
                  onFocus={() => setActiveId(p.id)}
                  onClick={() => setActiveId(p.id)}
                  className={`w-full text-left p-4 rounded-md border transition-all duration-300 ease-smooth ${
                    on ? 'bg-card border-water shadow-lg' : 'border-transparent hover:bg-card/60'
                  }`}
                >
                  <span className="flex items-center justify-between gap-4 font-display font-bold text-lg">
                    {p.title}
                    <span aria-hidden="true" className={`text-accent transition-transform ${on ? 'translate-x-1' : ''}`}>&rarr;</span>
                  </span>
                  <span className={`grid transition-all duration-300 ease-smooth ${on ? 'grid-rows-[1fr] mt-2' : 'grid-rows-[0fr]'}`}>
                    <span className="overflow-hidden text-secondary text-sm leading-relaxed">{p.description}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="relative min-h-[22rem] lg:min-h-[30rem] rounded-lg overflow-hidden bg-ink">
          {/* Default (sync) mode: the panels are absolutely positioned so the new one
              wipes in over the old while it fades. "popLayout" mode is deliberately
              NOT used — it needs Framer Motion layout/projection features that the
              lightweight domAnimation bundle (LazyMotion strict) doesn't include, which
              crashes when animations run (e.g. phones with reduced motion off). */}
          <AnimatePresence>
            <m.div
              key={active.id}
              className="absolute inset-0"
              initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <m.img
                src={active.image.small}
                srcSet={srcSet(active.image)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                decoding="async"
                alt={active.image.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            </m.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-dark-text">
            <p className="font-mono text-xs text-water-light">Recommended: {active.fix}</p>
            <p className="font-display font-bold text-2xl md:text-3xl mt-1 text-balance">{active.title}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="accent" onClick={() => start(active)}>Get this fixed</Button>
              {active.slug && (
                <Link to={`/solutions/${active.slug}`} className="min-h-[48px] inline-flex items-center font-bold underline underline-offset-4">
                  How we fix it
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
