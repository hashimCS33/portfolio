// Converts the original screenshots in Portfolio-Images/ into web-ready WebP copies
// under public/projects/<slug>/. The originals are only read, never modified.
// Run with: node scripts/optimize-screenshots.mjs
// Uses the sharp build that ships with Next.js, so no extra dependency is needed.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = "Portfolio-Images";
const target = path.join("public", "projects");

// Source folder name -> public slug
const folders = {
  tradCore: "tradecore",
  Foooda: "fooda",
  TaskMangemnt: "taskflow",
  Gym: "gym-management",
};

let before = 0;
let after = 0;

for (const [folder, slug] of Object.entries(folders)) {
  const outDir = path.join(target, slug);
  await mkdir(outDir, { recursive: true });
  for (const file of (await readdir(path.join(source, folder))).filter(name => name.endsWith(".png"))) {
    const input = path.join(source, folder, file);
    const output = path.join(outDir, file.replace(/\.png$/, ".webp"));
    // High quality keeps small interface text crisp; smartSubsample protects coloured text edges.
    const info = await sharp(input).webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(output);
    const original = (await stat(input)).size;
    before += original;
    after += info.size;
    console.log(`${slug}/${path.basename(output)}  ${info.width}x${info.height}  ${kb(original)} -> ${kb(info.size)}`);
  }
}

console.log(`\nTotal: ${kb(before)} -> ${kb(after)} (${Math.round((1 - after / before) * 100)}% smaller)`);

function kb(bytes) {
  return Math.round(bytes / 1024) + " KB";
}
