export function TextField({ label, name, error, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-medium text-primary mb-2">{label}</span>
      <input
        name={name}
        className={`w-full min-h-[44px] px-4 py-3 bg-card border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'border-red-500' : 'border-border'
        }`}
        {...props}
      />
      {error && <span className="block text-xs text-red-600 mt-1">{error}</span>}
    </label>
  );
}

export function TextareaField({ label, name, error, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-medium text-primary mb-2">{label}</span>
      <textarea
        name={name}
        rows={4}
        className={`w-full px-4 py-3 bg-card border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'border-red-500' : 'border-border'
        }`}
        {...props}
      />
      {error && <span className="block text-xs text-red-600 mt-1">{error}</span>}
    </label>
  );
}

export function SelectField({ label, name, error, options, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-sm font-medium text-primary mb-2">{label}</span>
      <select
        name={name}
        className={`w-full min-h-[44px] px-4 py-3 bg-card border rounded-sm focus:outline-none focus:ring-2 focus:ring-accent ${
          error ? 'border-red-500' : 'border-border'
        }`}
        {...props}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="block text-xs text-red-600 mt-1">{error}</span>}
    </label>
  );
}

// Large tappable option cards for the Find My Solution steps 1-3 (UI/UX 5.2:
// prefer big cards over tiny radio buttons on mobile).
const GRID_COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' };

export function OptionCards({ options, value, onChange, columns = 2 }) {
  return (
    <div className={`grid ${GRID_COLS[columns] || GRID_COLS[2]} gap-3`}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`min-h-[56px] px-4 py-3 text-sm font-medium border rounded-sm text-left transition-colors ${
            value === opt.value
              ? 'border-accent bg-accent/10 text-primary'
              : 'border-border bg-card text-secondary hover:border-primary'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
