// Regenerates the favicon, app icons, share image and structured-data logo
// from the official stacked logo (src/assets/brand/keeplo-stacked-primary.svg).
//   node scripts/generate-brand-assets.mjs . [preview-dir]
// Outputs: src/app/{icon.svg,favicon.ico,apple-icon.png,opengraph-image.png}
// and public/brand/keeplo-logo-512.png. Uses the sharp package that Next.js
// installs. Logo geometry is unchanged; colors follow the client's navy
// reference (white letters, coral accent, #A8BDE8 tagline).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(process.argv[2] || ".");
const previewDir = process.argv[3] || path.join(os.tmpdir(), "keeplo-brand-preview");
// sharp is installed by Next.js (not a direct dependency), so resolve it from the project.
const sharp = createRequire(path.join(root, "package.json"))("sharp");
const src = fs.readFileSync(path.join(root, "src/assets/brand/keeplo-stacked-primary.svg"), "utf8");

const NAVY = "#051848"; // official SVG
const CORAL = "#EB6E5F"; // official SVG
const WHITE = "#FFFFFF"; // reference image letters
const TAGLINE = "#A8BDE8"; // sampled from the reference image

const paths = [...src.matchAll(/<path d="([^"]+)" fill="([^"]+)"\/>/g)].map((m, i) => {
  const firstY = parseFloat(m[1].match(/^M[\d.]+ ([\d.]+)/)[1]);
  return { d: m[1], fill: m[2], index: i, tagline: firstY > 590 };
});
if (paths.length !== 36) throw new Error("unexpected path count " + paths.length);
const mark = paths.slice(0, 4);

const reversed = (p) => (p.fill === CORAL ? CORAL : p.tagline ? TAGLINE : WHITE);
// Paths 0 and 2 (the K stem's cap and body) touch edge to edge; antialiasing
// leaves a hairline seam between them. A 2.5-unit outline in the same color closes it.
const SEAM_PATHS = new Set([0, 2]);
const pathTags = (list, fillFor) =>
  list
    .map((p) => {
      const fill = fillFor(p);
      const seam = SEAM_PATHS.has(p.index) ? ` stroke="${fill}" stroke-width="2.5"` : "";
      return `<path d="${p.d}" fill="${fill}"${seam}/>`;
    })
    .join("");

async function bbox(list) {
  // Render at 4x on transparent and trim to find the exact painted bounds.
  const scale = 4;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${479 * scale}" height="${608 * scale}" viewBox="0 0 479 608">${pathTags(list, () => "#000")}</svg>`;
  const { info } = await sharp(Buffer.from(svg)).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  const x = -info.trimOffsetLeft / scale, y = -info.trimOffsetTop / scale;
  return { x, y, w: info.width / scale, h: info.height / scale };
}

/** Square icon: navy background (optionally rounded) with the K mark centered. */
function iconSvg(size, markBox, { padding, radius }) {
  const inner = size * (1 - 2 * padding);
  const s = inner / Math.max(markBox.w, markBox.h);
  const tx = (size - markBox.w * s) / 2 - markBox.x * s;
  const ty = (size - markBox.h * s) / 2 - markBox.y * s;
  const r = radius * size;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
    `<rect width="${size}" height="${size}" rx="${r}" fill="${NAVY}"/>` +
    `<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${s.toFixed(5)})">${pathTags(mark, reversed)}</g></svg>`;
}

/** 1200x630 share image: full stacked logo, reversed, centered on navy. */
function ogSvg(allBox) {
  const W = 1200, H = 630, logoH = 430;
  const s = logoH / allBox.h;
  const tx = (W - allBox.w * s) / 2 - allBox.x * s;
  const ty = (H - allBox.h * s) / 2 - allBox.y * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<rect width="${W}" height="${H}" fill="${NAVY}"/>` +
    `<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${s.toFixed(5)})">${pathTags(paths, reversed)}</g></svg>`;
}

function ico(pngs) {
  // ICO container with embedded PNG images (supported by all current browsers).
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const entries = []; const datas = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length; entries.push(e); datas.push(buf);
  }
  return Buffer.concat([header, ...entries, ...datas]);
}

(async () => {
  const markBox = await bbox(mark);
  const allBox = await bbox(paths);
  console.log({ markBox, allBox });

  const app = path.join(root, "src/app");
  const pub = path.join(root, "public/brand");
  fs.mkdirSync(pub, { recursive: true });
  fs.mkdirSync(previewDir, { recursive: true });

  // Vector icon for modern browsers (rounded tile).
  const iconVector = iconSvg(512, markBox, { padding: 0.2, radius: 0.22 });
  fs.writeFileSync(path.join(app, "icon.svg"), iconVector);

  // favicon.ico: 16, 32, 48 (tighter padding so the K stays legible when tiny).
  const icoPngs = [];
  for (const size of [16, 32, 48]) {
    const svg = iconSvg(size * 8, markBox, { padding: size === 16 ? 0.12 : 0.16, radius: 0.2 });
    const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
    icoPngs.push({ size, buf });
    fs.writeFileSync(path.join(previewDir, `favicon-${size}.png`), buf);
  }
  fs.writeFileSync(path.join(app, "favicon.ico"), ico(icoPngs));

  // Apple touch icon: full-bleed square (iOS rounds the corners itself).
  await sharp(Buffer.from(iconSvg(180 * 4, markBox, { padding: 0.2, radius: 0 }))).resize(180, 180).png().toFile(path.join(app, "apple-icon.png"));

  // Organization logo for structured data (square, 512).
  await sharp(Buffer.from(iconSvg(512 * 2, markBox, { padding: 0.2, radius: 0 }))).resize(512, 512).png().toFile(path.join(pub, "keeplo-logo-512.png"));

  // Share image.
  await sharp(Buffer.from(ogSvg(allBox))).png({ compressionLevel: 9 }).toFile(path.join(app, "opengraph-image.png"));

  for (const f of ["icon.svg", "favicon.ico", "apple-icon.png", "opengraph-image.png"]) {
    const st = fs.statSync(path.join(app, f)); console.log(f, st.size, "bytes");
  }
  console.log("keeplo-logo-512.png", fs.statSync(path.join(pub, "keeplo-logo-512.png")).size, "bytes");
})().catch((e) => { console.error(e); process.exit(1); });
