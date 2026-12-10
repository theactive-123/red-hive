// Renders blog cover art to image files with the pre-installed Chromium.
//   npm run covers                 -> every post in scripts/blog-covers/covers.mjs
//   npm run covers -- <slug> ...   -> only those posts
// Output per post:
//   public/images/blog/<slug>.webp       1200x1000  cards on /insights
//   public/images/blog/<slug>-wide.webp  2000x1000  hero on the post page
//   public/images/blog/og/<slug>.jpg     1200x630   social share image (with title)
// Then it writes src/data/blog/covers.json so the site knows which covers exist.
import { createRequire } from "node:module";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { css } from "./blog-covers/styles.mjs";
import { covers } from "./blog-covers/covers.mjs";
import { esc } from "./blog-covers/widgets.mjs";

// Playwright is installed globally in this environment, so load it with require.
const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const outDir = path.join(pub, "images/blog");
const tmpDir = path.join(root, ".cover-build");
fs.mkdirSync(path.join(outDir, "og"), { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

// Read titles from the post data files (plain text scan, no TS import needed).
const titles = {};
for (const f of ["src/data/posts.ts", ...fs.readdirSync(path.join(root, "src/data/blog")).filter((f) => f.endsWith(".ts")).map((f) => `src/data/blog/${f}`)]) {
  const src = fs.readFileSync(path.join(root, f), "utf8");
  for (const m of src.matchAll(/slug: "([^"]+)",\s*\n\s*title: "([^"]+)"/g)) titles[m[1]] = m[2];
}

const FORMATS = {
  card: { W: 1200, H: 1000, copy: { x: 84, y: 80, w: 1030 }, fs: { brand: 22, kick: 15, hook: 100, sub: 0, title: 0 }, gap: [26, 24, 0], region: [-70, 370, 1340, 650], glow: [["a", 62, 72], ["b", -8, 8]], hx: "65%" },
  wide: { W: 2000, H: 1000, copy: { x: 110, y: 96, w: 690 }, fs: { brand: 24, kick: 16, hook: 118, sub: 30, title: 0 }, gap: [40, 34, 30], region: [820, 30, 1200, 960], glow: [["a", 72, 50], ["b", 2, 95]], hx: "72%" },
  og: { W: 1200, H: 630, copy: { x: 70, y: 62, w: 500 }, fs: { brand: 18, kick: 12, hook: 0, sub: 0, title: 46 }, gap: [26, 22, 0], region: [590, 10, 650, 620], glow: [["a", 78, 50], ["b", 0, 100]], hx: "78%" },
};

function page(slug, c, fmtName) {
  const f = FORMATS[fmtName];
  const [rx, ry, rw, rh] = f.region;
  const s = Math.min(rw / 1000, rh / 770);
  const sx = rx + (rw - 1000 * s) / 2;
  const sy = ry + (rh - 770 * s) / 2;
  const glows = f.glow.map(([k, gx, gy]) => `<div class="glow ${k}" style="left:${gx}%;top:${gy}%;transform:translate(-50%,-50%)"></div>`).join("");
  const text =
    fmtName === "og"
      ? `<p class="title">${esc(titles[slug] ?? "")}</p>`
      : `<p class="hook">${c.hook}</p>${f.fs.sub ? `<p class="sub">${esc(c.sub)}</p>` : ""}`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
:root{--W:${f.W}px;--H:${f.H}px;--fs-brand:${f.fs.brand}px;--fs-kick:${f.fs.kick}px;--fs-hook:${f.fs.hook}px;--fs-sub:${f.fs.sub}px;--fs-title:${f.fs.title}px;--gap1:${f.gap[0]}px;--gap2:${f.gap[1]}px;--gap3:${f.gap[2]}px}
${css(pathToFileURL(path.join(root, "src/app/fonts")).href)}
</style></head><body>
<div class="canvas t-${c.theme}" style="--hx:${f.hx}">
  ${glows}<div class="rays"></div><div class="hex"></div>
  <div class="copy" style="left:${f.copy.x}px;top:${f.copy.y}px;width:${f.copy.w}px">
    <div class="brand"><img src="${pathToFileURL(path.join(pub, "mark.png")).href}" alt="">Red Hive Digital <small>/ Insights</small></div>
    <span class="kicker"><i></i>${esc(c.kicker)}</span>
    ${text}
  </div>
  ${fmtName === "og" ? `<div class="url-foot" style="left:${f.copy.x}px;bottom:56px">redhivedigital.com/insights</div>` : ""}
  <div class="stage-wrap" style="left:${sx}px;top:${sy}px"><div class="stage" style="transform:scale(${s})"><div class="scene" ${c.tilt ? `style="--tilt:${c.tilt}"` : ""}>
    ${c.els.join("\n")}
  </div></div></div>
  <div class="vign"></div><div class="grain"></div>
</div></body></html>`;
}

const only = process.argv.slice(2);
const slugs = Object.keys(covers).filter((s) => !only.length || only.includes(s));
const unknown = only.filter((s) => !covers[s]);
if (unknown.length) {
  console.error(`No cover config for: ${unknown.join(", ")} (add it to scripts/blog-covers/covers.mjs)`);
  process.exit(1);
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 2 });
const pg = await ctx.newPage();
for (const slug of slugs) {
  const c = covers[slug];
  for (const fmt of Object.keys(FORMATS)) {
    const f = FORMATS[fmt];
    // Images in the stage are given relative to public/images/.
    const html = page(slug, c, fmt).replace(/src="(work\/[^"]+)"/g, (_, p) => {
      const file = path.join(pub, "images", p);
      if (!fs.existsSync(file)) throw new Error(`${slug}: missing image ${p}`);
      return `src="${pathToFileURL(file).href}"`;
    });
    const tmp = path.join(tmpDir, `${slug}-${fmt}.html`);
    fs.writeFileSync(tmp, html);
    await pg.setViewportSize({ width: f.W, height: f.H });
    await pg.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    await pg.evaluate(() => document.fonts.ready);
    const png = await pg.screenshot({ type: "png" });
    const img = sharp(png).resize(f.W, f.H);
    if (fmt === "card") await img.webp({ quality: 82 }).toFile(path.join(outDir, `${slug}.webp`));
    if (fmt === "wide") await img.webp({ quality: 82 }).toFile(path.join(outDir, `${slug}-wide.webp`));
    if (fmt === "og") await img.jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(outDir, "og", `${slug}.jpg`));
  }
  console.log("cover:", slug);
}
await browser.close();
fs.rmSync(tmpDir, { recursive: true, force: true });

// Manifest of every cover on disk, with alt text.
const manifest = {};
for (const slug of Object.keys(covers)) {
  if (fs.existsSync(path.join(outDir, `${slug}.webp`))) manifest[slug] = { alt: `${titles[slug] ?? slug}: cover illustration` };
}
fs.writeFileSync(path.join(root, "src/data/blog/covers.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`covers.json: ${Object.keys(manifest).length} covers`);
