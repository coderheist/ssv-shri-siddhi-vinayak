// Every photo slot on the site. Replace a file in /public (same name) or change the
// path here to swap an image everywhere it is used. `small` is an 800px variant
// (see scripts/optimize-images.mjs) so phones don't download the full-size file.
const photo = (name, alt, dir = '/images/') => ({ src: `${dir}${name}.webp`, small: `${dir}${name}-800.webp`, alt });

export const IMAGES = {
  heroSkyline: photo('hero-waterproofing', 'Applicator waterproofing a rooftop at sunset'),
  roofMembrane: photo('site-roof-membrane', 'Membrane being rolled onto a roof slab at sunset'),
  wallCoating: photo('site-wall-coating', 'Waterproof coating being rolled onto a concrete wall'),
  siteInspection: photo('site-crane-inspection', 'Engineers inspecting a structure on site'),
  roofCrew: photo('waterproofing-1', 'Crew applying waterproofing across a roof', '/'),
  terraceBrush: photo('waterproofing-2', 'Waterproofing coat being brushed on a terrace', '/'),
};

export const srcSet = (img) => img.src.startsWith('/images/') ? `${img.small} 800w, ${img.src} 1672w` : `${img.src} 800w`;

// Product pack shots used in the "Supply" step.
export const SUPPLY_SHOTS = [
  '/images/products/nitoproof.webp',
  '/images/products/brushbond.webp',
  '/images/products/renderoc.webp',
];
