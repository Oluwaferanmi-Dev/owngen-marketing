// Rebuilds the responsive artwork in public/art from the originals in assets/art.
// Run with: npm run art
// The files are cached for a year, so bump VERSION here and in lib/art.ts after
// changing an original.
import { mkdir, rm } from "node:fs/promises";
import sharp from "sharp";

const VERSION = "v2";
const RATIO = 1.5; // The studio frame is never taller than this, so crop the rest.
const art = {
  "jade-after-dark": [480, 750, 960, 1280],
  "sun-room": [480, 750, 880],
  "velvet-iris": [480, 750, 880],
};
const out = `public/art/${VERSION}`;
await rm("public/art", { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const [name, widths] of Object.entries(art)) {
  const source = `assets/art/${name}.webp`;
  const { width, height } = await sharp(source).metadata();
  const cropped = Math.round(width / RATIO);
  const frame = () =>
    sharp(source).extract({
      left: 0,
      top: Math.floor((height - cropped) / 2),
      width,
      height: cropped,
    });
  for (const w of widths)
    await frame()
      .resize(w)
      .avif({ quality: 52, effort: 9 })
      .toFile(`${out}/${name}-${w}.avif`);
  // One WebP for browsers without AVIF, and a small one for the picker.
  await frame().resize(750).webp({ quality: 78 }).toFile(`${out}/${name}-750.webp`);
  await frame()
    .resize(111, 78, { fit: "cover" })
    .webp({ quality: 70 })
    .toFile(`${out}/${name}-thumb.webp`);
}
