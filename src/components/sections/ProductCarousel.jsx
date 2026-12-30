import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import { SplitText } from '../ui/Reveal.jsx';
import { fosrocCategories } from '../../data/products.js';

const products = [
  ...new Map(fosrocCategories.flatMap((c) => c.products.map((p) => [p.name, { ...p, category: c.category }]))).values(),
];

export default function ProductCarousel() {
  const rail = useRef(null);
  const scroll = (dir) => rail.current.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <Section className="overflow-hidden">
      <div className="flex items-end justify-between gap-6 mb-10">
        <SplitText as="h2" text="Fosroc products we supply" className="block font-display text-4xl md:text-5xl font-bold max-w-xl text-balance" />
        <div className="hidden md:flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? 'Previous products' : 'Next products'}
              onClick={() => scroll(d)}
              className="w-12 h-12 rounded-full border border-border hover:bg-card grid place-items-center transition-colors"
            >
              {d < 0 ? '←' : '→'}
            </button>
          ))}
        </div>
      </div>
      <div ref={rail} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none]">
        {products.map((p) => (
          <Link
            key={p.name}
            to={`/get-quote?product=${encodeURIComponent(p.name)}`}
            className="snap-start shrink-0 w-64 group"
          >
            <div className="rounded-md overflow-hidden bg-white border border-border">
              <img
                src={p.image}
                alt={`Fosroc ${p.name}`}
                loading="lazy"
                width="500"
                height="500"
                className="w-full aspect-square object-contain transition-transform duration-500 ease-smooth group-hover:scale-105"
              />
            </div>
            <p className="mt-3 font-display font-bold text-lg">{p.name}</p>
            <p className="text-sm text-secondary">{p.category}</p>
          </Link>
        ))}
        <Link to="/products" className="snap-start shrink-0 w-64 grid place-items-center rounded-md border border-dashed border-border font-bold text-accent hover:bg-card transition-colors">
          View full catalog &rarr;
        </Link>
      </div>
    </Section>
  );
}
