// Per PRD Section 8: content policy requires clearly labeled placeholders
// instead of fabricated or generic stock imagery.
export default function Placeholder({ label = 'Photo coming soon', className = '', aspect = 'aspect-[4/3]' }) {
  return (
    <div
      className={`${aspect} w-full flex items-center justify-center bg-border/40 border border-dashed border-secondary/40 rounded-sm ${className}`}
    >
      <span className="text-xs font-medium uppercase tracking-wide text-secondary px-4 text-center">
        {label}
      </span>
    </div>
  );
}
