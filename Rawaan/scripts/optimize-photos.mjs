import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ASSET_DIR = path.resolve('client/public/assets/images');
const files = fs.readdirSync(ASSET_DIR).filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'));

async function optimize() {
  console.log('Optimizing photographic assets in client/public/assets/images...');
  for (const file of files) {
    const fullPath = path.join(ASSET_DIR, file);
    const stat = fs.statSync(fullPath);
    if (stat.size > 800 * 1024) { // larger than 800KB
      const tempPath = path.join(ASSET_DIR, `temp-${file}`);
      console.log(`Optimizing ${file} (${Math.round(stat.size / 1024)} KB)...`);
      await sharp(fullPath)
        .resize({ width: 1600, withoutEnlargement: true })
        .jpeg({ quality: 85, mozjpeg: true })
        .toFile(tempPath);
      fs.unlinkSync(fullPath);
      fs.renameSync(tempPath, fullPath);
      const newStat = fs.statSync(fullPath);
      console.log(`✓ ${file}: ${Math.round(stat.size / 1024)} KB -> ${Math.round(newStat.size / 1024)} KB`);
    } else {
      console.log(`• ${file} is already lightweight (${Math.round(stat.size / 1024)} KB)`);
    }
  }
}

optimize().then(() => console.log('Done optimizing photos!'));
