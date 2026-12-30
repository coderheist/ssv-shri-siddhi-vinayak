// Single source for SEO/GEO/AEO content. Used by the React app and by scripts/prerender.mjs,
// so crawlers that do not run JavaScript read the same text as visitors.
import { BUSINESS, SITE_URL } from '../lib/constants.js';
import { solutions } from './solutions.js';
import { projects } from './projects.js';
import { fosrocIntro, supplyBrands } from './products.js';

const NAME = BUSINESS.legalName;
const AREAS = BUSINESS.serviceAreasText;
export const SHARE_IMAGE = `${SITE_URL}/images/hero-waterproofing.webp`;

export const FAQS = [
  { q: `What does ${NAME} do?`, a: `${NAME} consults, supplies and applies construction chemicals for waterproofing, concrete repair and expansion joint repair in ${AREAS}.` },
  { q: 'Why does my roof or wall leak even after a coat?', a: 'Usually the source of the water was never found, so the coating sits over the wrong cause and fails. We inspect the structure first, then choose the system.' },
  { q: 'Do you only supply, or also apply?', a: 'Both. We supply genuine products and our own trained crew applies them to the manufacturer’s specification.' },
  { q: 'Are you an authorized distributor?', a: 'We are an authorized Fosroc distributor. We also supply other brands, including Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa and Bondone; those are supplied, not authorized.' },
  { q: 'Do you show prices?', a: 'No. Every site, surface and quantity is different, so we quote after understanding your requirement. Use Get Quote or WhatsApp us.' },
  { q: 'Which areas do you serve?', a: `${AREAS}.` },
  { q: 'How do I book a site visit?', a: `Use Book a Site Visit, message us on WhatsApp, or call ${BUSINESS.phoneDisplay}.` },
];

const SYSTEMS = {
  caption: 'Common waterproofing systems compared (general guidance; confirm with the product data sheet)',
  head: ['System', 'What it is', 'Typical use', 'Check before choosing'],
  rows: [
    ['APP membrane', 'Polymer-modified bitumen sheet, usually torch-applied', 'Roofs and terraces', 'Sound primed surface, detailing at joints, top protection'],
    ['Cementitious coating', 'Polymer-modified cement-based coat, brush-applied', 'Bathrooms, tanks, walls', 'Expected movement, curing time'],
    ['Epoxy system', 'Two-part resin', 'Floors, chemical exposure, crack injection', 'Dry substrate, sunlight exposure'],
  ],
};

const service = (slug, label, description, intro, faqs, table = SYSTEMS) => ({
  path: `/services/${slug}`, label, eyebrow: 'Services', table, faqs,
  title: `${label} in Mathura`, h1: `${label} in ${AREAS}`, description,
  paras: [intro, `${NAME} inspects the site, supplies the system and applies it with a trained crew.`],
});

export const services = [
  service('app-membrane-waterproofing', 'APP Membrane Waterproofing',
    'APP membrane waterproofing for roofs and terraces in Mathura, Vrindavan and Govardhan. Site inspection, supply and application.',
    'APP membrane is a factory-made, polymer-modified bitumen sheet bonded to a primed roof or terrace to form a continuous waterproof layer.',
    [{ q: 'Where is APP membrane used?', a: 'Mainly on roofs and terraces. Joints, corners and drain outlets need careful detailing.' }]),
  service('cementitious-coating', 'Cementitious Waterproof Coating',
    'Cementitious waterproof coating for bathrooms, water tanks and walls in Mathura, Vrindavan and Govardhan.',
    'A cementitious coating is a polymer-modified, cement-based layer brushed onto concrete or plaster.',
    [{ q: 'Can a cementitious coating be used in a water tank?', a: 'Many can, but for drinking water the specific product must be rated for potable water contact. We confirm this from the data sheet.' }]),
  service('epoxy-systems', 'Epoxy Systems',
    'Epoxy coatings, grouting and crack injection in Mathura, Vrindavan and Govardhan, supplied and applied by a trained crew.',
    'Epoxy systems are two-part resins used for floor protection, grouting and structural crack injection.',
    [{ q: 'Is epoxy suitable for an open terrace?', a: 'Standard epoxy is generally not UV stable, so an exposed terrace usually needs a different system or a protective topcoat.' }]),
  service('expansion-joint-repair', 'Expansion Joint Repair',
    'Expansion joint repair and sealing in Mathura, Vrindavan and Govardhan using polysulphide and polyurethane sealant systems.',
    'Expansion joint repair removes failed filler and rebuilds the joint with backer rod, primer and a flexible sealant that accommodates movement.',
    [{ q: 'Why does a sealed expansion joint leak again?', a: 'Common causes are a rigid filler, a wrong joint profile or a poorly prepared surface.' }],
    { caption: 'Joint sealant types (general guidance)', head: ['Sealant', 'Often chosen for'], rows: [['Polysulphide', 'Water-retaining structures and building joints'], ['Polyurethane', 'Joints with movement or traffic'], ['Silicone', 'Glazing and facade joints']] }),
  service('microsilica-fly-ash', 'Microsilica and Fly Ash Supply',
    'Microsilica and fly ash supply for concrete work in Mathura, Vrindavan and Govardhan. Ask for a quote.',
    'Microsilica and fly ash are mineral admixtures blended into concrete to improve properties such as durability and permeability.',
    [{ q: 'What is the difference between microsilica and fly ash?', a: 'Microsilica is a very fine silica used in small doses for dense, high-strength concrete. Fly ash replaces part of the cement and gains strength more slowly. Dosage comes from the mix design.' }],
    { caption: 'Microsilica vs fly ash (general guidance)', head: ['Material', 'Source', 'Main effect'], rows: [['Microsilica', 'By-product of silicon alloy production', 'Higher strength, lower permeability'], ['Fly ash', 'By-product of coal-fired power plants', 'Better workability, less heat of hydration']] }),
];

const city = (slug, name, focus, problem, answer) => ({
  path: `/locations/${slug}`, label: name, eyebrow: 'Service area',
  title: `Waterproofing Contractor in ${name}`, h1: `Waterproofing and concrete repair in ${name}`,
  description: `Waterproofing, concrete repair and expansion joint repair in ${name}. ${focus} Book a site visit.`,
  paras: [`${NAME} serves ${name} with consultation, supply and application of construction chemicals.`, focus],
  table: SYSTEMS,
  faqs: [{ q: problem, a: answer }, { q: `How do I book a site visit in ${name}?`, a: `Call or WhatsApp ${BUSINESS.phoneDisplay}, or use the Book a Site Visit form.` }],
});

export const locations = [
  city('mathura', 'Mathura', 'For homes, commercial buildings and industrial sites: roof, basement, bathroom and retaining wall leakage.',
    'What should I check first for a damp basement?', 'Find where the water comes from: ground water, a leaking pipe or surface drainage. Each needs a different repair.'),
  city('vrindavan', 'Vrindavan', 'For hotels, guest houses, ashrams and homes: terraces, bathrooms and water tanks.',
    'Can bathroom leakage be fixed without breaking tiles?', 'Sometimes, if the fault is in the tile joints. A failed layer under the tiles or a pipe leak usually needs opening up.'),
  city('govardhan', 'Govardhan', 'For homes, lodging and commercial buildings: roof seepage, wall dampness and concrete cracks.',
    'Are all cracks in concrete serious?', 'No. Hairline surface cracks differ from structural ones, so the cause is assessed before choosing filler or injection.'),
];

const brands = {
  path: '/brands', label: 'Brands', eyebrow: 'Brands', title: 'Fosroc Distributor and Brands We Supply',
  h1: 'Construction chemical brands we supply', description: `Authorized Fosroc distributor in Mathura. We also supply ${supplyBrands.slice(1).join(', ')}.`,
  paras: [fosrocIntro],
  table: { caption: 'Brand relationship', head: ['Brand', 'Relationship'], rows: supplyBrands.map((b) => [b, b === 'Fosroc' ? 'Authorized distributor' : 'Supplied (not an authorized distributorship)']) },
  faqs: [FAQS[3]],
};

export const landingPages = [...services, ...locations, brands];

const simple = (path, title, h1, description, paras = [description], extra = {}) => ({ path, title, h1, description, paras, ...extra });

export function allPages() {
  return [
    simple('/', `${NAME} | Waterproofing in Mathura`, `${NAME}: waterproofing and construction chemicals in Mathura, Vrindavan and Govardhan`,
      'Waterproofing, concrete repair and expansion joint repair in Mathura, Vrindavan and Govardhan. Authorized Fosroc distributor: consult, supply, apply.',
      [`${NAME} is an authorized Fosroc distributor and applicator with ${BUSINESS.yearsExperience}+ years in construction chemicals.`], { faqs: FAQS, table: SYSTEMS }),
    ...landingPages,
    simple('/solutions', 'Solutions', 'Waterproofing and repair solutions', 'Waterproofing, concrete repair, grouting and sealant solutions in Mathura.'),
    ...solutions.map((s) => simple(`/solutions/${s.slug}`, `${s.name} in Mathura`, `${s.name} in Mathura`, `${s.intro} Serving ${AREAS}.`, [s.tagline, s.intro, s.subTypes.join(', ')])),
    simple('/products', 'Products', 'Genuine Fosroc products', 'Fosroc construction chemical products, supplied in Mathura.', [fosrocIntro]),
    simple('/projects', 'Projects', 'Our projects', 'Waterproofing and construction chemical projects.', [projects.map((p) => p.title).join('; ')]),
    ...projects.map((p) => simple(`/projects/${p.slug}`, p.title, p.title, p.title, [p.title], { noindex: !p.summary })),
    simple('/about', 'About Us', `About ${NAME}`, `${NAME} is an authorized Fosroc distributor and applicator in Mathura.`),
    simple('/contact', 'Contact Us', `Contact ${NAME}`, `Call, WhatsApp or email ${NAME} in Mathura.`, [`Phone: ${BUSINESS.phoneDisplay}`, `Email: ${BUSINESS.email}`, `Address: ${BUSINESS.address}`]),
    simple('/book-site-inspection', 'Book a Site Visit', 'Book your site visit', 'Book a site visit for waterproofing, concrete repair or expansion joint repair in Mathura.'),
    simple('/get-quote', 'Get a Quote', 'Request a quote', 'Request a quote for waterproofing, concrete repair or expansion joint repair in Mathura.'),
  ];
}

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'HomeAndConstructionBusiness'],
  '@id': `${SITE_URL}/#business`,
  name: NAME,
  alternateName: BUSINESS.name,
  url: SITE_URL,
  image: SHARE_IMAGE,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  description: `Authorized Fosroc distributor and applicator: waterproofing, concrete repair and expansion joint repair in ${AREAS}.`,
  address: { '@type': 'PostalAddress', addressLocality: 'Mathura', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
  areaServed: BUSINESS.serviceAreas.map((name) => ({ '@type': 'City', name })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.label, url: SITE_URL + s.path } })),
  },
};

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
