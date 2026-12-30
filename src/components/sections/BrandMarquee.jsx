import { supplyBrands } from '../../data/products.js';

export default function BrandMarquee() {
  const row = [...supplyBrands, ...supplyBrands, ...supplyBrands];
  return (
    <div tabIndex={0} className="marquee-track border-b border-border overflow-hidden bg-bg py-6">
      <div className="flex gap-16 animate-marquee whitespace-nowrap">
        {row.map((name, i) => (
          <span key={`${name}-${i}`} className="text-lg font-bold text-secondary/60 uppercase tracking-wide">
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
