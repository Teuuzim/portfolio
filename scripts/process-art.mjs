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

// Space traveler: key out the flat green background and soften the edge.
const { data, info } = await sharp("art-src/traveler12-pockets.jpg").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
for (let i = 0; i < width * height; i++) {
  const o = i * channels;
  const [r, g, b] = [data[o], data[o + 1], data[o + 2]];
  const greenness = g - Math.max(r, b);
  if (greenness > 90) {
    data[o + 3] = 0;
  } else if (greenness > 25) {
    // Edge pixels: fade out and remove the green spill so no halo shows on dark backgrounds.
    data[o + 3] = Math.round(255 * (1 - (greenness - 25) / 65));
    data[o + 1] = Math.min(g, Math.max(r, b));
  } else if (greenness > 8) {
    data[o + 1] = Math.min(g, Math.max(r, b) + 8);
  }
}
await sharp(data, { raw: { width, height, channels } })
  .trim({ threshold: 1 })
  .webp({ quality: 88, alphaQuality: 95 })
  .toFile(`${OUT}/traveler-v12.webp`);

console.log("art ready in", OUT);

