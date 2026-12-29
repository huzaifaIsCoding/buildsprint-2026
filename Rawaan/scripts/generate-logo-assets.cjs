const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = 'C:/Users/HUZAYFA/.gemini/antigravity/brain/492f06dd-d627-4291-ac2a-59c11bcf397b/.user_uploaded/media_1798548094618_81c800ca.png';
const logoDir = path.resolve(__dirname, '../client/public/assets/rawaan/logo');
const publicDir = path.resolve(__dirname, '../client/public');

if (!fs.existsSync(logoDir)) {
  fs.mkdirSync(logoDir, { recursive: true });
}

async function generate() {
  console.log('Processing source image:', srcPath);
  const src = sharp(srcPath);
  const meta = await src.metadata();

  // 1. Extract Full Logo Trimmed
  // Bounds: minX: 152, maxX: 1896, minY: 91, maxY: 582
  const fullLeft = 152;
  const fullTop = 91;
  const fullWidth = 1896 - 152 + 1; // 1745
  const fullHeight = 582 - 91 + 1;  // 492

  console.log(`Extracting full logo: ${fullWidth}x${fullHeight} from (${fullLeft}, ${fullTop})`);

  const fullTrimmedBuffer = await sharp(srcPath)
    .extract({ left: fullLeft, top: fullTop, width: fullWidth, height: fullHeight })
    .toBuffer();

  // Full HD PNG
  await sharp(fullTrimmedBuffer)
    .png({ compressionLevel: 9 })
    .toFile(path.join(logoDir, 'rawaan-logo-hd.png'));

  // Standard optimized 2x PNG (width: 872, height: 246)
  await sharp(fullTrimmedBuffer)
    .resize({ width: 872, height: 246, fit: 'inside' })
    .png({ compressionLevel: 9, quality: 100 })
    .toFile(path.join(logoDir, 'rawaan-logo.png'));

  // Standard optimized 2x WebP (lossless)
  await sharp(fullTrimmedBuffer)
    .resize({ width: 872, height: 246, fit: 'inside' })
    .webp({ lossless: true, quality: 100 })
    .toFile(path.join(logoDir, 'rawaan-logo.webp'));

  console.log('Full logo assets written to:', logoDir);

  // 2. Extract Standalone Symbol
  // Bounds: symMinX: 152, symMaxX: 545, symMinY: 91, symMaxY: 582
  const symLeft = 152;
  const symTop = 91;
  const symWidth = 545 - 152 + 1; // 394
  const symHeight = 582 - 91 + 1; // 492

  console.log(`Extracting standalone symbol: ${symWidth}x${symHeight} from (${symLeft}, ${symTop})`);

  const symTrimmedBuffer = await sharp(srcPath)
    .extract({ left: symLeft, top: symTop, width: symWidth, height: symHeight })
    .toBuffer();

  // Create square 512x512 canvas with symbol centered and comfortable breathing room (height: 440)
  const targetSymbolHeight = 440;
  const targetSymbolWidth = Math.round((symWidth / symHeight) * targetSymbolHeight); // ~352
  const resizedSymbolBuffer = await sharp(symTrimmedBuffer)
    .resize({ width: targetSymbolWidth, height: targetSymbolHeight, fit: 'fill' })
    .toBuffer();

  const padX = Math.round((512 - targetSymbolWidth) / 2);
  const padY = Math.round((512 - targetSymbolHeight) / 2);

  const symbolSquareMaster = await sharp({
    create: {
      width: 512,
      height: 512,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([
      {
        input: resizedSymbolBuffer,
        left: padX,
        top: padY
      }
    ])
    .png()
    .toBuffer();

  // Write master symbol files
  await sharp(symbolSquareMaster).png().toFile(path.join(logoDir, 'rawaan-symbol.png'));
  await sharp(symbolSquareMaster).webp({ lossless: true }).toFile(path.join(logoDir, 'rawaan-symbol.webp'));

  // 3. Generate Favicon & App Icons
  // 512x512
  await sharp(symbolSquareMaster).png().toFile(path.join(publicDir, 'android-chrome-512x512.png'));
  // 192x192
  await sharp(symbolSquareMaster)
    .resize(192, 192)
    .png()
    .toFile(path.join(publicDir, 'android-chrome-192x192.png'));
  // 180x180 (Apple touch icon)
  await sharp(symbolSquareMaster)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  // 32x32
  await sharp(symbolSquareMaster)
    .resize(32, 32)
    .png()
    .toFile(path.join(publicDir, 'favicon-32x32.png'));
  // 16x16
  await sharp(symbolSquareMaster)
    .resize(16, 16)
    .png()
    .toFile(path.join(publicDir, 'favicon-16x16.png'));

  // Multi-size ICO: Write 32x32 PNG as favicon.ico (modern browsers and Google search accept PNG in .ico)
  // or build a true ICO header if needed. Let's write the 32x32 buffer to favicon.ico
  const ico32 = await sharp(symbolSquareMaster).resize(32, 32).png().toBuffer();
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), ico32);

  console.log('All logo, symbol, favicon, and app icon assets successfully generated!');
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
