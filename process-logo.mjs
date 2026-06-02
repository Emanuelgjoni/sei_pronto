import sharp from "sharp";
import { mkdir } from "node:fs/promises";

await mkdir("./assets", { recursive: true });

const src = "./logo-page-1.png";

// Read raw RGBA pixels and key out the white background.
// The logo is saturated red/green line-art on pure white, so we use
// "whiteness" = min(r,g,b) as the alpha key (keeps anti-aliased edges + color).
const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
for (let i = 0; i < data.length; i += channels) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const m = Math.min(r, g, b);          // ~255 on white, low on color
  let a;
  if (m >= 238) a = 0;                  // background -> fully transparent
  else if (m <= 224) a = 255;           // ink -> fully opaque
  else a = Math.round(((238 - m) / 14) * 255); // feather the edge
  data[i + 3] = a;
}

const mk = () => sharp(Buffer.from(data), { raw: { width, height, channels } });

// 1. Full logo, trimmed tight to its content.
await mk().trim({ threshold: 1 }).png().toFile("./assets/logo.png");
const full = await sharp("./assets/logo.png").metadata();
console.log(`assets/logo.png  ${full.width}x${full.height}`);

// 2. Compact "SP" mark: from the trimmed full logo, take the left emblem
//    region (the intertwined S/P knot), then trim tight again.
//    (sharp applies trim BEFORE extract, so these must be separate passes)
await sharp("./assets/logo.png")
  .extract({ left: 0, top: 0, width: Math.round(full.width * 0.50), height: full.height })
  .trim({ threshold: 1 })
  .png()
  .toFile("./assets/mark.png");
const mark = await sharp("./assets/mark.png").metadata();
console.log(`assets/mark.png  ${mark.width}x${mark.height}`);

// 3. Favicon: the mark, centered on a square transparent canvas, 256px.
const markBuf = await sharp("./assets/mark.png")
  .resize({ width: 220, height: 220, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer();
await sharp({
  create: { width: 256, height: 256, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([{ input: markBuf, gravity: "center" }])
  .png()
  .toFile("./assets/favicon.png");
console.log("assets/favicon.png  256x256");
