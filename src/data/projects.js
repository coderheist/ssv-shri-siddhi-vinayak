// Project names supplied by the owner. No summaries, photos or claims are
// added until the owner provides and verifies them (PRD Section 8).
const list = [
  ['itc-welcome-mathura', 'ITC Welcome, Mathura', true],
  ['char-dham', 'Char Dham', true],
  ['hotel-shri-radha-resort', 'Hotel Shri Radha Resort', true],
  ['myra-hotel', 'Myra Hotel', true],
  ['vrindavan-orchid', 'Vrindavan Orchid', false],
  ['garg-brother-complex', 'Garg Brother Complex', false],
  ['techman-city', 'Techman City', false],
  ['gurukripa-anandham', 'Gurukripa Anandham', false],
];

export const projects = list.map(([slug, title, isFeatured]) => ({
  slug,
  title,
  isFeatured,
  isPublished: true,
}));

export function getFeaturedProjects() {
  return projects.filter((p) => p.isPublished && p.isFeatured);
}

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug && p.isPublished);
}
