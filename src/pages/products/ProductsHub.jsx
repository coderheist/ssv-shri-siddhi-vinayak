import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import SEO from '../../components/layout/SEO.jsx';
import Section from '../../components/ui/Section.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import Button from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { fosrocIntro, fosrocCategories, supplyBrands } from '../../data/products.js';
import { track } from '../../lib/analytics.js';

const ALL = 'All';

function QuickView({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <m.div
          className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <m.aside
            className="w-full max-w-md h-full bg-bg p-6 md:p-8 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" onClick={onClose} aria-label="Close" className="ml-auto flex w-11 h-11 items-center justify-center text-2xl text-secondary hover:text-primary">
              &times;
            </button>
            <div className="rounded-md overflow-hidden bg-white border border-border">
              <img src={product.image} alt={`Fosroc ${product.name}`} width="500" height="500" className="w-full aspect-square object-contain" />
            </div>
            <p className="font-mono text-xs text-water mt-6">{product.category}</p>
            <h2 className="font-display text-3xl font-extrabold mt-1">{product.name}</h2>
            <p className="text-secondary mt-3 leading-relaxed">
              Genuine Fosroc product, supplied through our authorized distributorship. Tell us your surface, area and
              location and we will confirm the right system and quote.
            </p>
            <div className="mt-6 grid gap-3">
              <Button to={`/get-quote?product=${encodeURIComponent(product.name)}`} variant="accent" onClick={() => track('product_quote_click', { product: product.name })}>
                Request a quote
              </Button>
              <Button
                href={`https://wa.me/919219792647?text=${encodeURIComponent(`Hi, I need a quote for Fosroc ${product.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
              >
                Ask on WhatsApp
              </Button>
            </div>
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export default function ProductsHub() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cat = params.get('cat') || ALL;
  const [selected, setSelected] = useState(null);

  function update(next) {
    const merged = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== ALL ? merged.set(k, v) : merged.delete(k)));
    setParams(merged, { replace: true });
  }

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    return fosrocCategories
      .filter((g) => cat === ALL || g.category === cat)
      .map((g) => ({
        ...g,
        products: g.products.filter((p) => !term || `${p.name} ${g.category}`.toLowerCase().includes(term)),
      }))
      .filter((g) => g.products.length);
  }, [q, cat]);

  return (
    <>
      <SEO title="Products" description="Fosroc construction chemical products, supplied in Mathura." path="/products" />
      <PageHeader
        eyebrow="Products"
        title="Genuine Fosroc products, by category"
        description={`${fosrocIntro} We also supply ${supplyBrands.slice(1).join(', ')}, and more.`}
      />

      <div className="sticky top-16 md:top-20 z-20 bg-bg/90 backdrop-blur border-b border-border">
        <div className="max-w-container mx-auto px-4 md:px-12 py-3 flex flex-col md:flex-row gap-3 md:items-center">
          <input
            type="search"
            value={q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder="Search products, e.g. Nitoproof, grout, sealant"
            aria-label="Search products"
            className="md:w-80 min-h-[44px] px-4 rounded-sm border border-border bg-card"
          />
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] -mx-1 px-1">
            {[ALL, ...fosrocCategories.map((c) => c.category)].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => update({ cat: c })}
                aria-pressed={cat === c}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-sm font-semibold border transition-colors ${
                  cat === c ? 'bg-ink text-dark-text border-ink' : 'border-border hover:border-primary/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Section>
        {groups.length === 0 ? (
          <p className="text-secondary">No product matches &ldquo;{q}&rdquo;. Try a different name, or ask us on WhatsApp.</p>
        ) : (
          <div className="space-y-14">
            {groups.map((group) => (
              <div key={group.category}>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">{group.category}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                  {group.products.map((p) => (
                    <button key={p.name} type="button" onClick={() => setSelected({ ...p, category: group.category })} className="text-left group">
                      <Card hoverLift className="h-full !p-0 overflow-hidden">
                        <img
                          src={p.image}
                          alt={`Fosroc ${p.name}`}
                          loading="lazy"
                          width="500"
                          height="500"
                          className="w-full aspect-square object-contain bg-white transition-transform duration-500 ease-smooth group-hover:scale-105"
                        />
                        <div className="p-4 md:p-5">
                          <h3 className="font-display text-lg font-bold">{p.name}</h3>
                          <p className="text-sm text-secondary mb-3">Fosroc</p>
                          <span className="text-sm font-bold text-accent">Quick view &rarr;</span>
                        </div>
                      </Card>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-14 text-secondary">
          Looking for Dr. Fixit, Sika, MYK Laticrete or another brand? We supply those too.{' '}
          <Link to="/contact" className="text-accent font-bold underline underline-offset-4">Ask us</Link>.
        </p>
      </Section>
      <QuickView product={selected} onClose={() => setSelected(null)} />
    </>
  );
}
