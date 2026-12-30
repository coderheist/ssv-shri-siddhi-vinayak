import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import { Card } from '../ui/Card.jsx';
import { fosrocIntro, supplyBrands } from '../../data/products.js';

export default function BrandSection() {
  return (
    <Section>
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 max-w-xl">
        Genuine products, not lookalikes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link to="/products">
          <Card hoverLift className="h-full border-t-2 border-t-accent">
            <h3 className="text-2xl font-bold text-primary mb-3">Fosroc</h3>
            <p className="text-secondary">{fosrocIntro}</p>
          </Card>
        </Link>
        <Card className="h-full">
          <h3 className="text-2xl font-bold text-primary mb-3">Other brands we supply</h3>
          <p className="text-secondary">
            {supplyBrands.slice(1).join(', ')}, microsilica, fly ash, and many more.
          </p>
        </Card>
      </div>
    </Section>
  );
}
