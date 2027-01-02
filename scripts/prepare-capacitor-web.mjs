import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const webDir = path.join(root, "www");
const iconDir = path.join(root, "assets", "icons");
const sourceIcon = path.join(iconDir, "IMG_9462.png");

await fs.access(sourceIcon);
await fs.mkdir(iconDir, { recursive: true });
await sharp(sourceIcon).resize(192, 192, { fit: "contain" }).png().toFile(path.join(iconDir, "icon-192.png"));
await sharp(sourceIcon).resize(512, 512, { fit: "contain" }).png().toFile(path.join(iconDir, "icon-512.png"));

await fs.rm(webDir, { recursive: true, force: true });
await fs.mkdir(webDir, { recursive: true });

for (const file of ["index.html", "manifest.json", "service-worker.js"]) {
  await fs.copyFile(path.join(root, file), path.join(webDir, file));
}

for (const directory of ["src", "data", "assets"]) {
  await fs.cp(path.join(root, directory), path.join(webDir, directory), { recursive: true });
}

const required = [
  "index.html",
  "manifest.json",
  "service-worker.js",
  "src/js/app.js",
  "src/css/style.css",
  "data/questions.json",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png"
];

for (const relativePath of required) {
  await fs.access(path.join(webDir, relativePath));
}

console.log("TRIVION Android web bundle prepared:", required.length, "required files verified.");
