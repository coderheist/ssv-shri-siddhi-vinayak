import { useEffect, useState } from 'react';
import { AnimatePresence, m, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import Button from '../ui/Button.jsx';
import { SplitText, Reveal } from '../ui/Reveal.jsx';
import { useFindMySolution } from '../../context/FindMySolutionContext.jsx';
import { usePrefs } from '../../lib/prefs.jsx';
import { BUSINESS, waLink } from '../../lib/constants.js';
import { track } from '../../lib/analytics.js';
import { IMAGES, srcSet } from '../../data/images.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const CHIPS = ['Authorized Fosroc distributor', `${BUSINESS.yearsExperience}+ years`, 'Mathura · Vrindavan · Govardhan'];

// Background slides. The first (the supplied banner photo) has its own baked-in
// headline text near the edges, so it is zoomed toward the applicator and softened
// to keep that text out of view; the others are clean photos.
const SLIDES = [
  { ...IMAGES.roofMembrane, label: 'Membrane application', pos: '72% 50%' },
  { ...IMAGES.wallCoating, label: 'Coating on RCC wall', pos: '70% 40%' },
  { ...IMAGES.heroSkyline, label: 'Roof waterproofing', style: { transformOrigin: '62% 68%', transform: 'scale(1.9)', filter: 'blur(1.5px) brightness(0.75)' } },
  { ...IMAGES.siteInspection, label: 'Site inspection', pos: '86% 45%' },
];

// Phones get a plain crossfade (opacity only, no zoom or slide) and the 800px images:
// full-screen transforms are what make slideshows janky on mid-range phones.
// Phones/tablets: the photo fills the top half only (so the subject is not cropped away
// behind text); desktop: full-bleed.
function Slides({ slides, index, reduce, lite }) {
  const s = slides[index % slides.length];
  const simple = reduce || lite;

  useEffect(() => {
    const t = setTimeout(() => {
      slides.forEach((x) => {
        const img = new Image();
        img.srcset = srcSet(x);
        img.sizes = '100vw';
      });
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-x-0 top-0 h-[54svh] sm:h-[60svh] lg:inset-0 lg:h-auto bg-ink overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false}>
        <m.div
          key={s.src}
          className="absolute inset-0"
          initial={simple ? { opacity: 0 } : { x: '100%' }}
          animate={simple ? { opacity: 1 } : { x: '0%' }}
          exit={simple ? { opacity: 0 } : { x: '-35%', opacity: 0.6 }}
          transition={{ duration: simple ? 0.9 : 1.1, ease: [0.77, 0, 0.175, 1] }}
        >
          <m.img
            src={s.src}
            srcSet={srcSet(s)}
            sizes="100vw"
            alt=""
            fetchpriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: s.pos, ...(lite ? {} : s.style) }}
            initial={lite ? false : { scale: 1.12 }}
            animate={lite ? undefined : { scale: 1 }}
            transition={{ duration: 7, ease: 'linear' }}
          />
        </m.div>
      </AnimatePresence>
      {/* Phones/tablets: photo shows at the top, fading to solid ink behind the text below. Desktop: text on the left, photo on the right. */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/0 lg:bg-gradient-to-r lg:from-ink lg:via-ink/70 lg:to-ink/25" />
    </div>
  );
}

// Two tilted photo cards that drift with the cursor at different depths.
function PhotoStack() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const a = { x: useTransform(sx, [-1, 1], [-14, 14]), y: useTransform(sy, [-1, 1], [-10, 10]) };
  const b = { x: useTransform(sx, [-1, 1], [22, -22]), y: useTransform(sy, [-1, 1], [16, -16]) };

  useEffect(() => {
    if (reduce) return;
    const on = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', on);
    return () => window.removeEventListener('pointermove', on);
  }, [reduce, mx, my]);

  return (
    <div className="relative h-[30rem] xl:h-[34rem]" aria-hidden="true">
      <m.figure
        style={reduce ? undefined : a}
        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }}
        animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-0 w-[68%] rotate-[3deg] rounded-md overflow-hidden shadow-2xl border border-white/20"
      >
        <img src={IMAGES.terraceBrush.src} alt="" className="w-full aspect-[4/5] object-cover" />
        <figcaption className="absolute bottom-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-ink/80 text-white">Terrace waterproofing</figcaption>
      </m.figure>
      <m.figure
        style={reduce ? undefined : b}
        initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0 }}
        animate={{ clipPath: 'inset(0% 0 0 0)', opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 bottom-0 w-[58%] -rotate-[4deg] rounded-md overflow-hidden shadow-2xl border border-white/20"
      >
        <img src={IMAGES.roofCrew.src} alt="" className="w-full aspect-[4/3] object-cover" />
        <figcaption className="absolute bottom-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded-full bg-water text-white">Roof membrane</figcaption>
      </m.figure>
    </div>
  );
}

export default function Hero() {
  const { open } = useFindMySolution();
  const { t } = usePrefs();
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [paused, setPaused] = useState(false);
  // The banner photo has baked-in text that only the desktop zoom crop hides, so phones skip it.
  const slides = isDesktop ? SLIDES : SLIDES.filter((x) => !x.style);

  // Auto-advance in a loop; pauses while the pointer is over the hero. Under
  // reduced motion the slides still change, but with a fade instead of a slide.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, [paused, index, slides.length]);

  return (
    <section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative min-h-[100svh] flex items-end lg:items-center text-white overflow-hidden bg-ink">
      <Slides slides={slides} index={index} reduce={reduce} lite={!isDesktop} />
      <div className="relative max-w-container mx-auto px-4 md:px-12 w-full pt-[44svh] sm:pt-[48svh] lg:pt-28 pb-24 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
        <div>
          <h1 aria-label={`${BUSINESS.legalName}: ${t('heroTitle')}`}>
            <span className="block font-mono text-xs text-water-light mb-5">{BUSINESS.legalName}</span>
            <SplitText
              as="span"
              text={t('heroTitle')}
              className="block font-display text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold text-balance"
            />
          </h1>
          <Reveal delay={0.4}>
            <p className="text-white/80 text-lg md:text-xl max-w-xl mt-6 leading-relaxed">
              We consult, supply, and apply construction chemicals for waterproofing (APP membrane, cementitious coat,
              epoxy), concrete repair and expansion joint repair &mdash; genuine products from Fosroc, Dr. Fixit, Sika,
              MYK Laticrete, Atul, Corsa, Bondone, microsilica, fly ash and many more, supplied and installed by a
              trained crew.
            </p>
          </Reveal>
          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-2">
              <Button variant="accent" onClick={() => { track('find_solution_open', { where: 'hero' }); open(); }}>
                {t('findSolution')}
              </Button>
              <Button to="/book-site-inspection" variant="ghost" className="text-white">
                {t('bookInspection')}
              </Button>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { where: 'hero' })}
                className="min-h-[48px] inline-flex items-center gap-2 font-bold text-whatsapp hover:underline underline-offset-4"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.7}>
            <ul className="mt-10 flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <li key={c} className="px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur text-sm text-white/90">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {isDesktop && (
          <div>
            <PhotoStack />
          </div>
        )}
      </div>

      <div className="absolute bottom-6 inset-x-0 flex items-center justify-between max-w-container mx-auto px-4 md:px-12">
        <div className="flex items-center gap-3" role="tablist" aria-label="Hero photos">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index % slides.length}
              aria-label={s.label}
              onClick={() => setIndex(i)}
              className="py-3"
            >
              <span className={`block h-1 rounded-full transition-all duration-500 ${i === index % slides.length ? "w-10 bg-accent" : "w-5 bg-white/40"}`} />
            </button>
          ))}
          <span className="hidden sm:block font-mono text-[11px] text-white/70 ml-2">{slides[index % slides.length].label}</span>
        </div>
        <span aria-hidden="true" className="hidden md:flex items-center gap-2 font-mono text-[10px] text-white/60">
          scroll <span className="block w-8 h-px bg-white/50" />
        </span>
      </div>
    </section>
  );
}
