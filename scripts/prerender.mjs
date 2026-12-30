// Runs after `vite build`: writes one static HTML file per route with its own head tags,
// JSON-LD and readable text, plus sitemap.xml, robots.txt and llms.txt. React replaces
// the #root text when it mounts.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', mode: 'production' });
const seo = await vite.ssrLoadModule('/src/data/seo.js');
const { SITE_URL, BUSINESS } = await vite.ssrLoadModule('/src/lib/constants.js');
await vite.close();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = (o) => `<script type="application/ld+json" data-static>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const template = (await readFile('dist/index.html', 'utf8'))
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace(/<meta\s+(name="(description|twitter:[^"]*)"|property="og:[^"]*")[\s\S]*?\/>/g, '')
  .replace(/<noscript>[\s\S]*?<\/noscript>/, '');

const pages = seo.allPages();
const nav = pages.filter((p) => !p.noindex).map((p) => `<li><a href="${p.path}">${esc(p.h1)}</a></li>`).join('');

for (const p of pages) {
  const url = SITE_URL + (p.path === '/' ? '' : p.path);
  const title = p.path === '/' ? p.title : `${p.title} | ${BUSINESS.name}`;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
    `<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">`,
    `<link rel="canonical" href="${url}">`,
    ...[['og:type', 'website'], ['og:site_name', BUSINESS.legalName], ['og:locale', 'en_IN'], ['og:title', title], ['og:description', p.description], ['og:url', url], ['og:image', seo.SHARE_IMAGE]]
      .map(([k, v]) => `<meta property="${k}" content="${esc(v)}">`),
    '<meta name="twitter:card" content="summary_large_image">',
    ld(seo.businessSchema),
    p.faqs ? ld(seo.faqSchema(p.faqs)) : '',
  ].join('\n');
  const table = p.table
    ? `<table><caption>${esc(p.table.caption)}</caption><tr>${p.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${p.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`
    : '';
  const body = `<main class="max-w-container mx-auto px-4 py-24"><h1>${esc(p.h1)}</h1>${p.paras.map((t) => `<p>${esc(t)}</p>`).join('')}${table}${(p.faqs || []).map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.a)}</p>`).join('')}<p><a href="tel:${BUSINESS.phone}">${BUSINESS.phoneDisplay}</a> · <a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></p><ul>${nav}</ul></main>`;
  const file = p.path === '/' ? 'dist/index.html' : `dist${p.path}/index.html`;
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, template.replace('</head>', () => `${head}\n</head>`).replace('<div id="root"></div>', () => `<div id="root">${body}</div>`));
}

const indexed = pages.filter((p) => !p.noindex);
const loc = (p) => SITE_URL + (p.path === '/' ? '/' : p.path);
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((p) => `  <url><loc>${loc(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
await writeFile('dist/llms.txt', `# ${BUSINESS.legalName}\n\n> Consultation, supply and application of construction chemicals in ${BUSINESS.serviceAreasText}. Authorized Fosroc distributor; other brands are supplied, not authorized.\n\n- Phone and WhatsApp: ${BUSINESS.phoneDisplay}\n- Email: ${BUSINESS.email}\n- Address: ${BUSINESS.address}\n\n## Pages\n\n${indexed.map((p) => `- [${p.h1}](${loc(p)}): ${p.description}`).join('\n')}\n`);
console.log(`Prerendered ${pages.length} pages (${indexed.length} in sitemap)`);
