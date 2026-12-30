import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Button from '../components/ui/Button.jsx';
import { landingPages, services, locations, faqSchema } from '../data/seo.js';
import NotFound from './NotFound.jsx';

export default function LandingPage() {
  const { pathname } = useLocation();
  const page = landingPages.find((p) => p.path === pathname.replace(/\/$/, ''));
  if (!page) return <NotFound />;

  return (
    <>
      <SEO title={page.title} description={page.description} path={page.path} />
      <Helmet><script type="application/ld+json">{JSON.stringify(faqSchema(page.faqs))}</script></Helmet>
      <PageHeader eyebrow={page.eyebrow} title={page.h1} description={page.paras[0]} />
      <Section>
        {page.paras.slice(1).map((p) => <p key={p} className="text-secondary text-lg max-w-2xl mb-6">{p}</p>)}
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-left text-sm border border-border">
            <caption className="text-left text-secondary mb-3">{page.table.caption}</caption>
            <thead><tr>{page.table.head.map((h) => <th key={h} scope="col" className="p-3 border border-border">{h}</th>)}</tr></thead>
            <tbody>{page.table.rows.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c} className="p-3 border border-border text-secondary">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        {page.faqs.map((f) => (
          <div key={f.q} className="mb-6 max-w-2xl">
            <h2 className="text-xl font-bold text-primary mb-2">{f.q}</h2>
            <p className="text-secondary">{f.a}</p>
          </div>
        ))}
        <div className="flex flex-wrap gap-3 my-10">
          <Button to="/book-site-inspection" variant="accent">Book a Site Visit</Button>
          <Button to="/get-quote" variant="secondary">Get Quote</Button>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {[...services, ...locations].filter((p) => p.path !== page.path).map((p) => (
            <li key={p.path}><Link to={p.path} className="text-accent underline">{p.label}</Link></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
