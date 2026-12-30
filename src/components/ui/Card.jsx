// hoverLift adds a cursor-following spotlight and lift (desktop hover only).
export function Card({ hoverLift = false, className = '', children, ...props }) {
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
  return (
    <div
      onMouseMove={hoverLift ? onMove : undefined}
      className={`relative bg-card border border-border rounded-md p-6 md:p-8 transition-all duration-300 ease-smooth ${
        hoverLift
          ? 'hover:-translate-y-1 hover:shadow-xl hover:border-water/40 [background-image:radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,0%),rgb(56_182_216/0.10),transparent_60%)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className = '' }) {
  return <span className={`block font-mono text-xs text-water mb-3 ${className}`}>{children}</span>;
}
