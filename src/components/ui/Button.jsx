import { useRef } from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-primary text-bg border border-primary hover:opacity-90',
  secondary: 'bg-transparent text-primary border border-primary/40 hover:border-primary hover:bg-primary/5',
  accent: 'bg-accent text-ink border border-accent hover:bg-accent-light',
  whatsapp: 'bg-whatsapp text-ink border border-whatsapp hover:opacity-90',
  ghost: 'bg-transparent text-current border border-current/30 hover:border-current',
};

const ARROW_VARIANTS = new Set(['primary', 'accent']);

export default function Button({ to, href, variant = 'primary', className = '', children, ...props }) {
  const ref = useRef(null);
  const magnetic = ARROW_VARIANTS.has(variant);

  // Desktop-only magnetic pull: the button drifts a few px toward the cursor.
  function onMove(e) {
    if (!magnetic || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
    el.style.transform = `translate(${x}px, ${y}px)`;
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = '';
  }

  const classes = `group inline-flex items-center justify-center gap-2 whitespace-nowrap px-6 py-3 min-h-[48px] text-[15px] font-bold rounded-sm transition-[transform,background-color,opacity,border-color] duration-200 ease-smooth active:scale-[0.97] ${VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {children}
      {magnetic && (
        <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-smooth group-hover:translate-x-1">
          &rarr;
        </span>
      )}
    </>
  );
  const shared = { ref, className: classes, onMouseMove: onMove, onMouseLeave: onLeave, ...props };

  if (to) return <Link to={to} {...shared}>{content}</Link>;
  if (href) return <a href={href} {...shared}>{content}</a>;
  return <button type={props.type || 'button'} {...shared}>{content}</button>;
}
