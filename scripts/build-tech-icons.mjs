// Writes the simple-icons glyphs the site uses to public/icons/tech/<name>.svg, so pages
// reference small cached files instead of inlining every SVG path into the HTML.
// Run: node scripts/build-tech-icons.mjs (re-run after adding a technology with a new icon).
import * as simpleIcons from "simple-icons";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const files = [];
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(join(d, e.name)) : /\.(ts|tsx)$/.test(e.name) && files.push(join(d, e.name))));
walk("src");
const names = new Set(files.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/icon[:=]\s*"(si[A-Za-z0-9]+)"/g)].map((m) => m[1])));
mkdirSync("public/icons/tech", { recursive: true });
let n = 0;
for (const name of [...names].sort()) {
  const icon = simpleIcons[name];
  if (!icon) {
    console.warn("missing icon", name);
    continue;
  }
  writeFileSync(`public/icons/tech/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${icon.path}"/></svg>\n`);
  n++;
}
console.log(`wrote ${n} icons`);
