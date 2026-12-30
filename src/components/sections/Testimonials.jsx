import Section from '../ui/Section.jsx';
import { Card } from '../ui/Card.jsx';
import { testimonials } from '../../data/testimonials.js';

export default function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <Section>
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 max-w-xl">What customers say</h2>
        <Card className="text-center py-16 max-w-xl mx-auto">
          <p className="text-secondary mb-4">Customer reviews are coming soon.</p>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent font-medium underline"
          >
            Find us on Google
          </a>
        </Card>
      </Section>
    );
  }

  return (
    <Section>
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 max-w-xl">What customers say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <Card key={t.id}>
            <p className="text-secondary mb-4">&ldquo;{t.quote}&rdquo;</p>
            <p className="font-semibold text-primary">{t.name}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
