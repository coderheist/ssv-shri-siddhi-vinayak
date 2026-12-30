import { useInView } from '../../hooks/useInView.js';

export default function NumberedItem({ index, title, description, className = '' }) {
  const [ref, isInView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      <span className="block text-sm font-semibold text-accent tracking-wide mb-3">
        {String(index).padStart(2, '0')}
      </span>
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      {description && <p className="text-secondary leading-relaxed">{description}</p>}
    </div>
  );
}
