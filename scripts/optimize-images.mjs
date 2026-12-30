// One-off: build web-sized variants. Run: node scripts/optimize-images.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const photos = [
  'public/images/site-roof-membrane.webp',
  'public/images/site-wall-coating.webp',
  'public/images/site-crane-inspection.webp',
  'public/images/hero-waterproofing.webp',
  'public/waterproofing-1.jpg',
  'public/waterproofing-2.jpg',
];
for (const f of photos) {
  const base = f.replace(/\.[a-z]+$/, '');
  await sharp(f).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 68 }).toFile(`${base}-800.webp`);
  if (!f.endsWith('.webp')) await sharp(f).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${base}.webp`);
  console.log(f, fs.statSync(`${base}-800.webp`).size);
}

const dir = 'public/images/products';
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpg|png)$/.test(f)) continue;
  const out = path.join(dir, f.replace(/\.(jpg|png)$/, '.webp'));
  await sharp(path.join(dir, f)).resize({ width: 600, height: 600, fit: 'contain', background: '#ffffff' }).webp({ quality: 78 }).toFile(out);
  fs.unlinkSync(path.join(dir, f));
  console.log(out, fs.statSync(out).size);
}
