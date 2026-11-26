// Prepares client product photos for the demo: unified framing on pure white (12 % field), AVIF + WebP, 320/640 px.
// Usage: node scripts/prepare-images.mjs <folder with original client photos (*.webp)>
// Source: product photos from the client's own catalogue (wp-content/uploads, 960x960 or 600x600).
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

const src = resolve(process.argv[2] ?? "");
const out = resolve("public/img/products");
mkdirSync(out, { recursive: true });
const SIZES = [320, 640];
const FIELD = 0.12;

for (const file of readdirSync(src).filter((f) => f.endsWith(".webp") && !f.startsWith("mascot"))) {
  const name = file.replace(/-(960x960|600x600)\.webp$/, "");
  // The client's photos sit on #F8F8F8: lift the background to pure white, then trim it.
  const lifted = await sharp(join(src, file)).flatten({ background: "#ffffff" }).linear(255 / 248, 0).toBuffer();
  const trimmed = await sharp(lifted).trim({ background: "#ffffff", threshold: 12 }).toBuffer({ resolveWithObject: true });
  const { width, height } = trimmed.info;
  const side = Math.round(Math.max(width, height) / (1 - 2 * FIELD));
  const square = await sharp(trimmed.data)
    .extend({
      top: Math.floor((side - height) / 2), bottom: Math.ceil((side - height) / 2),
      left: Math.floor((side - width) / 2), right: Math.ceil((side - width) / 2),
      background: "#ffffff",
    })
    .toBuffer();
  for (const s of SIZES) {
    const img = sharp(square).resize(s, s, { fit: "contain", background: "#ffffff" });
    await img.clone().webp({ quality: 80 }).toFile(join(out, `${name}-${s}.webp`));
    await img.clone().avif({ quality: 55 }).toFile(join(out, `${name}-${s}.avif`));
  }
  console.log("ok", name, `${width}x${height} -> ${side}`);
}
