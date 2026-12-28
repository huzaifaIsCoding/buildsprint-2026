import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = path.resolve('rawaan-artwork');
const TARGET_DIR = path.resolve('client/public/assets/rawaan');

const FOLDERS = ['hero', 'categories', 'decorations', 'footer'];

async function processAssets() {
  console.log('Processing artwork from:', SOURCE_DIR);
  console.log('Target directory:', TARGET_DIR);

  if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR, { recursive: true });
  }

  for (const folder of FOLDERS) {
    const srcFolder = path.join(SOURCE_DIR, folder);
    const destFolder = path.join(TARGET_DIR, folder);

    if (!fs.existsSync(destFolder)) {
      fs.mkdirSync(destFolder, { recursive: true });
    }

    const files = fs.readdirSync(srcFolder).filter(f => f.endsWith('.png'));

    for (const file of files) {
      const srcFile = path.join(srcFolder, file);
      const destPng = path.join(destFolder, file);
      const destWebp = path.join(destFolder, file.replace(/\.png$/, '.webp'));

      // Copy source PNG
      fs.copyFileSync(srcFile, destPng);

      // Generate optimized WebP preserving transparency
      const meta = await sharp(srcFile).metadata();
      console.log(`Optimizing ${folder}/${file} (${meta.width}x${meta.height}, channels=${meta.channels})`);

      await sharp(srcFile)
        .webp({ quality: 90, effort: 6, alphaQuality: 95 })
        .toFile(destWebp);

      const srcSize = (fs.statSync(srcFile).size / (1024 * 1024)).toFixed(2);
      const webpSize = (fs.statSync(destWebp).size / 1024).toFixed(1);
      console.log(`  -> ${file.replace(/\.png$/, '.webp')}: ${srcSize} MB -> ${webpSize} KB`);
    }
  }

  console.log('Artwork optimization complete.');
}

processAssets().catch(err => {
  console.error('Error optimizing artwork:', err);
  process.exit(1);
});
