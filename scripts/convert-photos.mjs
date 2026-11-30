#!/usr/bin/env node
/*
 * Converts phone photos for the site.
 *
 *   photo-originals/<folder>/*.{heic,jpg,png}  (gitignored, never deployed)
 *     -> public/images/projects/<folder>/<name>.webp
 *
 * - HEIC is decoded with macOS `sips` (sharp's prebuilt binaries can't read HEIC).
 * - sharp auto-rotates from EXIF, caps width at 2000px (no upscaling), writes WebP q80.
 * - sharp drops all metadata (EXIF/GPS/XMP/ICC) unless asked to keep it, so output is clean.
 * - Names come from scripts/photos.json. Photos marked "hold" go to
 *   photo-originals/_review/<folder>/ so they can't ship until reviewed.
 * - Optional per-photo edits in photos.json (applied in this order):
 *     "crop":       [left, top, width, height] as fractions of the rotated image
 *     "gains":      [r, g, b] channel multipliers (fix color casts)
 *     "contrast":   e.g. 1.08 (pivots around mid-gray)
 *     "brightness": e.g. 1.05, "saturation": e.g. 1.1
 *     "sharpen":    true
 *
 * Usage: npm run photos            (skips outputs that already exist)
 *        npm run photos -- --force (reconvert everything)
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "photo-originals");
const OUT = join(ROOT, "public/images/projects");
const REVIEW = join(SRC, "_review");
const MANIFEST = JSON.parse(readFileSync(join(ROOT, "scripts/photos.json"), "utf8")).folders;
const FORCE = process.argv.includes("--force");
const MAX_WIDTH = 2000;
const QUALITY = 80;

const HEIC = new Set([".heic", ".heif"]);
const RASTER = new Set([".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"]);
const kb = (b) => `${(b / 1024).toFixed(0)} KB`;

if (!existsSync(SRC)) {
  console.error(`No ${SRC} directory. Put originals in photo-originals/<folder>/.`);
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), "convert-photos-"));
let totalIn = 0;
let totalOut = 0;

try {
  const folders = readdirSync(SRC).filter((d) => !d.startsWith("_") && statSync(join(SRC, d)).isDirectory());
  for (const folder of folders) {
    const conf = MANIFEST[folder] ?? {};
    const slug = conf.slug ?? folder.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const files = readdirSync(join(SRC, folder))
      .filter((f) => HEIC.has(extname(f).toLowerCase()) || RASTER.has(extname(f).toLowerCase()))
      .sort();
    let auto = 0;

    for (const file of files) {
      const entry = conf.photos?.[file];
      if (!entry) console.warn(`  ! ${folder}/${file} is not in scripts/photos.json, using a generic name`);
      const name = entry?.name ?? `${slug}-${String(++auto).padStart(2, "0")}`;
      const destDir = entry?.hold ? join(REVIEW, folder) : join(OUT, folder);
      const dest = join(destDir, `${name}.webp`);
      if (existsSync(dest) && !FORCE) continue;
      mkdirSync(destDir, { recursive: true });

      const srcPath = join(SRC, folder, file);
      let input = srcPath;
      if (HEIC.has(extname(file).toLowerCase())) {
        input = join(tmp, `${name}.jpg`);
        execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "best", srcPath, "--out", input], { stdio: "ignore" });
      }

      // Auto-rotate first so crop fractions refer to the image as it's viewed.
      const { data, info: rot } = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
      let img = sharp(data);
      if (entry?.crop) {
        const [l, t, w, h] = entry.crop;
        img = img.extract({
          left: Math.round(l * rot.width),
          top: Math.round(t * rot.height),
          width: Math.round(w * rot.width),
          height: Math.round(h * rot.height),
        });
      }
      if (entry?.gains) img = img.linear(entry.gains, [0, 0, 0]);
      if (entry?.contrast) img = img.linear(entry.contrast, -(128 * entry.contrast) + 128);
      if (entry?.brightness || entry?.saturation) {
        img = img.modulate({ brightness: entry.brightness ?? 1, saturation: entry.saturation ?? 1 });
      }
      img = img.resize({ width: MAX_WIDTH, withoutEnlargement: true });
      if (entry?.sharpen) img = img.sharpen();

      const info = await img.webp({ quality: QUALITY }).toFile(dest);

      const before = statSync(srcPath).size;
      totalIn += before;
      totalOut += info.size;
      console.log(
        `${entry?.hold ? "HOLD " : "     "}${folder}/${file} (${kb(before)}) -> ${dest.replace(ROOT, "")} ${info.width}x${info.height} (${kb(info.size)})${entry?.hold ? `  [${entry.reason}]` : ""}`,
      );
    }
  }
  if (totalIn) console.log(`\nTotal: ${kb(totalIn)} -> ${kb(totalOut)}`);
  else console.log("Nothing to convert (use --force to redo existing outputs).");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
