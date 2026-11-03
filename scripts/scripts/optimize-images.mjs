import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGES_DIR = path.resolve(process.cwd(), "public/images");
const MAX_DIMENSION = 600;
// Static UI elements that should remain PNG only
const STATIC_UI_FILES = new Set(["cats.png", "apple.png"]);

async function optimizeImages() {
  if (!fs.existsSync(IMAGES_DIR)) {
    return;
  }

  const files = fs.readdirSync(IMAGES_DIR);
  let webpGenerated = 0;
  let pngOptimized = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (ext !== ".png" && ext !== ".jpg" && ext !== ".jpeg") {
      continue;
    }

    const baseName = path.basename(file, ext);
    const filePath = path.join(IMAGES_DIR, file);
    const webpPath = path.join(IMAGES_DIR, `${baseName}.webp`);

    try {
      let stat = fs.statSync(filePath);
      const metadata = await sharp(filePath).metadata();

      const needsResize =
        (metadata.width && metadata.width > MAX_DIMENSION) ||
        (metadata.height && metadata.height > MAX_DIMENSION);

      // 1. Optimize heavy original PNGs (> 250 KB or oversized dimensions)
      if ((needsResize || stat.size > 250 * 1024) && ext === ".png") {
        const pngBuf = await sharp(filePath)
          .resize({
            width: MAX_DIMENSION,
            height: MAX_DIMENSION,
            fit: "inside",
            withoutEnlargement: true,
          })
          .png({
            palette: true,
            quality: 80,
            effort: 5,
          })
          .toBuffer();

        if (pngBuf.length < stat.size) {
          fs.writeFileSync(filePath, pngBuf);
          pngOptimized++;
          stat = fs.statSync(filePath);
        }
      }

      // 2. Generate .webp for dishes (skip static UI files like Cats / Apple)
      if (STATIC_UI_FILES.has(file.toLowerCase())) {
        continue;
      }

      let webpNeedsUpdate = true;
      if (fs.existsSync(webpPath)) {
        const webpStat = fs.statSync(webpPath);
        if (webpStat.mtimeMs >= stat.mtimeMs && webpStat.size > 0) {
          webpNeedsUpdate = false;
        }
      }

      if (webpNeedsUpdate) {
        await sharp(filePath)
          .resize({
            width: MAX_DIMENSION,
            height: MAX_DIMENSION,
            fit: "inside",
            withoutEnlargement: true,
          })
          .webp({ quality: 80, effort: 5 })
          .toFile(webpPath);
        webpGenerated++;
      }
    } catch (err) {
      console.warn(`  ⚠ Skip ${file}:`, err.message);
    }
  }

  if (webpGenerated > 0 || pngOptimized > 0) {
    console.log(
      `[optimize-images] Done! Generated ${webpGenerated} dish WebP files, optimized ${pngOptimized} PNG files.`
    );
  } else {
    console.log("[optimize-images] All dish images and WebP files are up to date.");
  }
}

optimizeImages().catch((err) => {
  console.error("[optimize-images] Unexpected error:", err);
});
