import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { solutions } from '../../data/solutions.js';
import { fosrocCategories } from '../../data/products.js';
import { projects } from '../../data/projects.js';
import { usePrefs } from '../../lib/prefs.jsx';

const PAGES = [
  ['Home', '/'], ['Solutions', '/solutions'], ['Products', '/products'], ['Projects', '/projects'],
  ['About', '/about'], ['Contact', '/contact'], ['Book site inspection', '/book-site-inspection'], ['Get a quote', '/get-quote'],
];

function buildIndex() {
  const items = PAGES.map(([label, to]) => ({ label, to, type: 'Page' }));
  solutions.forEach((s) => items.push({ label: s.name, to: `/solutions/${s.slug}`, type: 'Solution', hint: s.subTypes.join(' ') }));
  fosrocCategories.forEach((c) =>
    c.products.forEach((p) => items.push({ label: p.name, to: `/get-quote?product=${encodeURIComponent(p.name)}`, type: 'Product', hint: c.category })),
  );
  projects.forEach((p) => items.push({ label: p.title, to: `/projects/${p.slug}`, type: 'Project' }));
  return items;
}

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { t } = usePrefs();
  const index = useMemo(buildIndex, []);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = term ? index.filter((i) => `${i.label} ${i.hint || ''} ${i.type}`.toLowerCase().includes(term)) : index.filter((i) => i.type === 'Page');
    return list.slice(0, 8);
  }, [q, index]);

  useEffect(() => {
    if (open) {
      setQ('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);
  useEffect(() => setActive(0), [q]);

  function go(item) {
    onClose();
    navigate(item.to);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && results[active]) go(results[active]);
  }

  return (
    <AnimatePresence>
      {open && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-ink/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <m.div
            initial={{ y: -12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -12, scale: 0.98 }}
            className="w-full max-w-xl bg-card text-primary rounded-lg shadow-2xl border border-border overflow-hidden"
            onKeyDown={onKeyDown}
          >
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('search')}
              aria-label="Search"
              className="w-full px-5 py-4 bg-transparent outline-none text-lg border-b border-border placeholder:text-secondary"
            />
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-4 py-6 text-secondary text-sm">No matches. Try “roof”, “grout” or “Nitoproof”.</li>}
              {results.map((r, i) => (
                <li key={`${r.type}-${r.label}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3 rounded-md ${i === active ? 'bg-water/10' : ''}`}
                  >
                    <span className="font-semibold">{r.label}</span>
                    <span className="font-mono text-[11px] text-secondary">{r.type}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="px-4 py-2 border-t border-border font-mono text-[11px] text-secondary flex gap-4">
              <span>↑↓ navigate</span><span>↵ open</span><span>esc close</span>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
