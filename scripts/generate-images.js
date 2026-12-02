import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = path.resolve('assets-source');
const outputDir = path.resolve('src/assets/images');

const presets = {
  hero: { widths: [640, 1280, 2520], names: ['hero'] },
  banner: { widths: [640, 1280, 2520], names: ['banner'] },
  wide: {
    widths: [672, 1344],
    names: ['cat-earbuds', 'cat-speakers-flex', 'cat-sunglasses-woman'],
  },
  square: {
    widths: [324, 648],
    names: ['cat-headphones', 'cat-speakers-micro', 'cat-sunglasses-man'],
  },
  product: {
    widths: [324, 648],
    names: ['speaker-revolve', 'speaker-flex', 'speaker-micro'],
    flatten: true,
  },
};

await fs.mkdir(outputDir, { recursive: true });

for (const preset of Object.values(presets)) {
  for (const name of preset.names) {
    const source = path.join(sourceDir, `${name}.png`);

    for (const width of preset.widths) {
      let image = sharp(source).resize({ width, withoutEnlargement: true });
      if (preset.flatten) image = image.flatten({ background: '#ffffff' });

      const base = path.join(outputDir, `${name}-${width}`);
      await image
        .clone()
        .jpeg({ quality: 82, mozjpeg: true })
        .toFile(`${base}.jpg`);
      await image.clone().webp({ quality: 80 }).toFile(`${base}.webp`);
      await image.clone().avif({ quality: 55 }).toFile(`${base}.avif`);
    }
  }
}
console.log('Images generated');
