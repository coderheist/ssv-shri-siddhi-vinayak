import { Helmet } from 'react-helmet-async';
import { BUSINESS, SITE_URL } from '../../lib/constants.js';
import { businessSchema, SHARE_IMAGE } from '../../data/seo.js';

function breadcrumbs(path, title) {
  const segs = path.split('/').filter(Boolean);
  if (!segs.length) return null;
  const label = (seg, last) => (last ? title.replace(/ in Mathura$/, '') : seg.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()));
  const items = [{ name: 'Home', url: SITE_URL + '/' }];
  segs.forEach((seg, i) => ['services', 'locations'].includes(seg) || items.push({ name: label(seg, i === segs.length - 1), url: SITE_URL + '/' + segs.slice(0, i + 1).join('/') }));
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export default function SEO({ title, description, path = '/', noindex = false }) {
  const crumbs = noindex ? null : breadcrumbs(path, title);
  const fullTitle = path === '/' ? title : `${title} | ${BUSINESS.name}`;
  const url = `${SITE_URL}${path === '/' ? '' : path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={BUSINESS.legalName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SHARE_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SHARE_IMAGE} />
      <script type="application/ld+json">{JSON.stringify(businessSchema)}</script>
      {crumbs && <script type="application/ld+json">{JSON.stringify(crumbs)}</script>}
    </Helmet>
  );
}
