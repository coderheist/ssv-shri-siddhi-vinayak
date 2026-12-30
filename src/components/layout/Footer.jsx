import { Link } from 'react-router-dom';
import { services } from '../../data/seo.js';
import { BUSINESS } from '../../lib/constants.js';

export default function Footer() {
  return (
    <footer className="bg-dark text-dark-text">
      <div className="max-w-container mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-extrabold text-lg mb-3">{BUSINESS.legalName}</h3>
          <p className="text-sm text-dark-text/70">
            Authorized Fosroc distributor and applicator with {BUSINESS.yearsExperience}+ years in
            construction chemicals across {BUSINESS.serviceAreasText}.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-dark-text/50 mb-4">Sitemap</h4>
          <ul className="md:space-y-2 text-sm">
            <li><Link to="/solutions" className="block py-2 md:py-0">Solutions</Link></li>
            {services.map((s) => (
              <li key={s.path}><Link to={s.path} className="block py-2 md:py-0">{s.label}</Link></li>
            ))}
            <li><Link to="/brands" className="block py-2 md:py-0">Brands</Link></li>
            <li><Link to="/products" className="block py-2 md:py-0">Products</Link></li>
            <li><Link to="/projects" className="block py-2 md:py-0">Projects</Link></li>
            <li><Link to="/about" className="block py-2 md:py-0">About</Link></li>
            <li><Link to="/contact" className="block py-2 md:py-0">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-dark-text/50 mb-4">Contact</h4>
          <ul className="md:space-y-2 text-sm">
            <li><a href={`tel:${BUSINESS.phone}`} className="block py-2 md:py-0">{BUSINESS.phoneDisplay}</a></li>
            <li><a href={`mailto:${BUSINESS.email}`} className="block py-2 md:py-0">{BUSINESS.email}</a></li>
            <li>{BUSINESS.address}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-dark-text/50 mb-4">Service Areas</h4>
          <ul className="md:space-y-2 text-sm">
            {BUSINESS.serviceAreas.map((area) => (
              <li key={area}><Link to={`/locations/${area.toLowerCase()}`} className="block py-2 md:py-0">{area}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-dark-text/10 py-6 text-center text-xs text-dark-text/50">
        &copy; {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
