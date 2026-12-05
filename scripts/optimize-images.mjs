import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = "public/images";
const OUTPUT_DIR = "public/images/optimized";

const PORTRAIT_SIZES = [480, 800, 1200];
const CERTIFICATE_WIDTH = 1600;

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function optimizePortrait() {
  const inputPath = path.join(INPUT_DIR, "kamran-portrait-4k.png");
  if (!fs.existsSync(inputPath)) {
    console.warn(`Input not found: ${inputPath}`);
    return;
  }

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  console.log(`Portrait: ${metadata.width}x${metadata.height}, format: ${metadata.format}`);

  const aspectRatio = metadata.width / metadata.height;

  for (const width of PORTRAIT_SIZES) {
    const height = Math.round(width / aspectRatio);

    for (const format of ["avif", "webp"]) {
      const outputName = `kamran-portrait-${width}.${format}`;
      const outputPath = path.join(OUTPUT_DIR, outputName);

      await image
        .clone()
        .resize(width, height, { fit: "inside", withoutEnlargement: true })
        .toFormat(format, { quality: 80, effort: 6 })
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`  ${outputName}: ${width}x${height}, ${(stats.size / 1024).toFixed(1)} KB`);
    }
  }
}

async function optimizeCertificate() {
  const inputPath = path.join(INPUT_DIR, "certificate-presentation.jpg");
  if (!fs.existsSync(inputPath)) {
    console.warn(`Input not found: ${inputPath}`);
    return;
  }

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  console.log(`Certificate: ${metadata.width}x${metadata.height}, format: ${metadata.format}`);

  const aspectRatio = metadata.width / metadata.height;
  const height = Math.round(CERTIFICATE_WIDTH / aspectRatio);

  for (const format of ["avif", "webp"]) {
    const outputName = `certificate-presentation.${format}`;
    const outputPath = path.join(OUTPUT_DIR, outputName);

    await image
      .clone()
      .resize(CERTIFICATE_WIDTH, height, { fit: "inside", withoutEnlargement: true })
      .toFormat(format, { quality: 85, effort: 6 })
      .toFile(outputPath);

    const stats = fs.statSync(outputPath);
    console.log(`  ${outputName}: ${CERTIFICATE_WIDTH}x${height}, ${(stats.size / 1024).toFixed(1)} KB`);
  }
}

async function main() {
  await ensureDir(OUTPUT_DIR);
  await optimizePortrait();
  await optimizeCertificate();
  console.log("Image optimization complete.");
}

main().catch((err) => {
  console.error("Image optimization failed:", err);
  process.exitCode = 1;
});