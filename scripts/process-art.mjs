// Turns the raw artwork in art-src/ into the web-ready files in public/art/.
// Run with: node scripts/process-art.mjs
import sharp from "sharp";

const OUT = "public/art";

// Background: keep it sharp enough for full-bleed use, but light on the wire.
// Mirrored, so the planet and mountains sit on the left and the right stays open for the figure.
await sharp("art-src/hero-bg-source.jpg")
  .flop()
  .resize({ width: 1920, withoutEnlargement: false })
  .webp({ quality: 82 })
  .toFile(`${OUT}/hero-bg-left.webp`);

// Portrait: key out the flat green background. Edge pixels are a blend of figure and green,
// so the green share is measured and subtracted, which leaves no halo on dark backgrounds.
const { data, info } = await sharp("art-src/portrait13-smile.jpg").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const corner = (5 * width + 5) * channels;
const green = [data[corner], data[corner + 1], data[corner + 2]];
const fullGreen = green[1] - Math.max(green[0], green[2]);
for (let o = 0; o < data.length; o += channels) {
  const greenness = data[o + 1] - Math.max(data[o], data[o + 2]);
  if (greenness > 45) {
    const alpha = Math.min(1, Math.max(0, 1 - (greenness - 10) / (fullGreen - 40)));
    for (let c = 0; c < 3 && alpha > 0; c++) {
      data[o + c] = Math.min(255, Math.max(0, (data[o + c] - (1 - alpha) * green[c]) / alpha));
    }
    data[o + 3] = Math.round(alpha * 255);
  }
  data[o + 1] = Math.min(data[o + 1], Math.max(data[o], data[o + 2]) + 6);
}
await sharp(data, { raw: { width, height, channels } })
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 })
  .webp({ quality: 88, alphaQuality: 95 })
  .toFile(`${OUT}/portrait-v13.webp`);

console.log("art ready in", OUT);

