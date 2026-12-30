export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wide border border-border rounded-full text-secondary ${className}`}
    >
      {children}
    </span>
  );
}
