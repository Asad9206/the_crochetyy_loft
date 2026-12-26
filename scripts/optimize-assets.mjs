import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const OUT_IMAGES = path.join(ROOT, 'public', 'images');
const OUT_PRODUCTS = path.join(OUT_IMAGES, 'products');
const OUT_HERO = path.join(ROOT, 'public', 'hero-frames');
const OUT_HERO_MOBILE = path.join(ROOT, 'public', 'hero-frames-mobile');

fs.mkdirSync(OUT_PRODUCTS, { recursive: true });
fs.mkdirSync(OUT_HERO, { recursive: true });
fs.mkdirSync(OUT_HERO_MOBILE, { recursive: true });

// 1. Copy original logo EXACTLY untouched
fs.copyFileSync(
  path.join(ROOT, 'extra pictures', 'logo.png'),
  path.join(OUT_IMAGES, 'logo.png')
);
console.log('✓ Copied original logo.png (untouched)');

// 2. Copy official scannable Instagram QR code untouched
fs.copyFileSync(
  path.join(ROOT, 'extra pictures', 'instagram qr.png'),
  path.join(OUT_IMAGES, 'instagram-qr.png')
);
console.log('✓ Copied official instagram-qr.png (untouched)');

// 3. Crop phone screenshot UI chrome from founder photo while keeping portrait + flower sticker + bouquet intact
const founderSrc = path.join(ROOT, 'extra pictures', 'iqra main picture front page.jpeg');
const founderMeta = await sharp(founderSrc).metadata();
const fw = founderMeta.width || 720;
const fh = founderMeta.height || 1600;
const cropTop = Math.round(fh * 0.135);
const cropBottom = Math.round(fh * 0.165);
const cropHeight = fh - cropTop - cropBottom;

await sharp(founderSrc)
  .extract({ left: 0, top: cropTop, width: fw, height: cropHeight })
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 86 })
  .toFile(path.join(OUT_IMAGES, 'founder-iqra.webp'));
console.log(`✓ Processed founder-iqra.webp (${fw}x${fh} -> cropped ${fw}x${cropHeight})`);

// Also process instapage.jpeg for optional reference
const instaSrc = path.join(ROOT, 'extra pictures', 'instapage.jpeg');
const instaMeta = await sharp(instaSrc).metadata();
const iw = instaMeta.width || 720;
const ih = instaMeta.height || 1600;
await sharp(instaSrc)
  .extract({ left: 0, top: Math.round(ih * 0.045), width: iw, height: Math.round(ih * 0.90) })
  .resize({ width: 700, withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile(path.join(OUT_IMAGES, 'instagram-preview.webp'));
console.log('✓ Processed instagram-preview.webp');

// 4. Clean slug mapping for all 37 product images
const productMap = [
  ['arirang keychain2.png', 'arirang-keychain.webp'],
  ['bow keychain.png', 'bow-keychain.webp'],
  ['cat ears hairclip.png', 'cat-ears-hair-clips.webp'],
  ['crochet hand bag.png', 'butterfly-crochet-handbag.webp'],
  ['floral claw clips.png', 'floral-claw-clips.webp'],
  ['football keychain.png', 'football-keychain.webp'],
  ['guitr keychain.png', 'guitar-keychain.webp'],
  ['hair hijab pin.png', 'flower-hijab-pin.webp'],
  ['hairclips.png', 'hair-clips-combo.webp'],
  ['heart keychain.png', 'sweetheart-bow-charm.webp'],
  ['lily keychain.png', 'lily-of-valley-charm.webp'],
  ['lip balm holder.png', 'mushroom-lip-balm-holder.webp'],
  ['maroon phonecase with bow .png', 'maroon-bow-phone-case.webp'],
  ['maroon phonecase.png', 'maroon-floral-phone-case.webp'],
  ['mushroom keychain.png', 'mushroom-keychain.webp'],
  ['parandi hair accesory.png', 'floral-parandi.webp'],
  ['pink phonecase.png', 'pink-bow-phone-case.webp'],
  ['pizza burger keychain.png', 'pizza-burger-keychain-set.webp'],
  ['purple phone case with bows.png', 'purple-bow-phone-case.webp'],
  ['rose bouquet keychain.png', 'mini-rose-bouquet-black.webp'],
  ['rose bouquet keychain2.png', 'mini-rose-bouquet-pink.webp'],
  ['rose bouquet.png', 'single-rose-bouquet.webp'],
  ['rose keychain.png', 'classic-rose-keychain.webp'],
  ['scrunchee.png', 'peach-lavender-scrunchie.webp'],
  ['scrunchee 2.png', 'watermelon-maroon-scrunchie.webp'],
  ['scrunchee 3.png', 'forest-green-scrunchie.webp'],
  ['scrunchee 4.png', 'purple-silver-scrunchie.webp'],
  ['scrunchee 5.png', 'ocean-blue-scrunchie.webp'],
  ['scrunchee 6.png', 'pink-blossom-scrunchie.webp'],
  ['signature bouquet.png', 'blush-blossom-bouquet.webp'],
  ['spiderman wrist band .png', 'spiderman-wrist-band-set.webp'],
  ['star keychain.png', 'pastel-star-keychains.webp'],
  ['sunflower keychain.png', 'sunflower-bag-charm.webp'],
  ['swiss roll keychain.png', 'swiss-roll-keychain.webp'],
  ['trainket coaster.png', 'trinket-coaster-basket.webp'],
  ['tulip headband.png', 'tulip-headbands.webp'],
  ['white blossom keychain.png', 'white-blossom-keychain.webp'],
];

const srcProductsDir = path.join(ROOT, 'all trending products');
let totalOrigBytes = 0;
let totalWebpBytes = 0;

for (const [srcName, outName] of productMap) {
  const srcPath = path.join(srcProductsDir, srcName);
  const outPath = path.join(OUT_PRODUCTS, outName);
  totalOrigBytes += fs.statSync(srcPath).size;
  await sharp(srcPath)
    .resize({ width: 820, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath);
  totalWebpBytes += fs.statSync(outPath).size;
}
console.log(
  `✓ Converted ${productMap.length} products: ${(totalOrigBytes / 1048576).toFixed(2)} MB -> ${(totalWebpBytes / 1048576).toFixed(2)} MB`
);

// 5. Optimize hero animation frames (desktop + lighter mobile)
const heroSrcDir = path.join(ROOT, 'hero animation');
const heroFiles = fs
  .readdirSync(heroSrcDir)
  .filter((f) => f.endsWith('.png'))
  .sort();

let heroOrigBytes = 0;
let heroDesktopBytes = 0;
let heroMobileBytes = 0;
let mobileCount = 0;

// Trim slight top/bottom edge noise? Check aspect ratio first; preserve full composition cleanly!
for (let i = 0; i < heroFiles.length; i++) {
  const srcPath = path.join(heroSrcDir, heroFiles[i]);
  heroOrigBytes += fs.statSync(srcPath).size;
  const idx = String(i + 1).padStart(2, '0');
  const outDesktop = path.join(OUT_HERO, `frame-${idx}.webp`);
  await sharp(srcPath)
    .resize({ width: 960, withoutEnlargement: true })
    .webp({ quality: 76, effort: 4 })
    .toFile(outDesktop);
  heroDesktopBytes += fs.statSync(outDesktop).size;

  // Every 2nd frame + last frame for lightweight mobile animation
  if (i % 2 === 0 || i === heroFiles.length - 1) {
    mobileCount++;
    const mIdx = String(mobileCount).padStart(2, '0');
    const outMobile = path.join(OUT_HERO_MOBILE, `frame-${mIdx}.webp`);
    await sharp(srcPath)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 68, effort: 4 })
      .toFile(outMobile);
    heroMobileBytes += fs.statSync(outMobile).size;
  }
}

// Save frame 36 (the gorgeous logo + flowers ending frame) as crisp poster fallback
await sharp(path.join(heroSrcDir, heroFiles[heroFiles.length - 1]))
  .resize({ width: 1080, withoutEnlargement: true })
  .webp({ quality: 84, effort: 5 })
  .toFile(path.join(OUT_IMAGES, 'hero-poster.webp'));

// Also save frame 28 (hearts, flowers, teddy bear collage) as editorial intro visual
await sharp(path.join(heroSrcDir, heroFiles[27]))
  .resize({ width: 1080, withoutEnlargement: true })
  .webp({ quality: 84, effort: 5 })
  .toFile(path.join(OUT_IMAGES, 'crochet-world-flatlay.webp'));

console.log(
  `✓ Hero frames (${heroFiles.length} desktop, ${mobileCount} mobile): ${(heroOrigBytes / 1048576).toFixed(2)} MB -> desktop ${(heroDesktopBytes / 1048576).toFixed(2)} MB, mobile ${(heroMobileBytes / 1048576).toFixed(2)} MB`
);
