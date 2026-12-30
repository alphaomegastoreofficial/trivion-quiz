import fs from "node:fs";
import path from "node:path";

const failures = [];
const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function fail(message) {
  failures.push(message);
}

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(full);
    return /\.(?:js|mjs|html)$/i.test(entry.name) ? [full] : [];
  });
}

const sourceFiles = [
  "index.html",
  "service-worker.js",
  ...walk(path.join(root, "src")).map((file) => path.relative(root, file)),
  ...walk(path.join(root, "community")).map((file) => path.relative(root, file))
];

const forbiddenPatterns = [
  { pattern: /\beval\s*\(/, label: "eval() usage" },
  { pattern: /\bnew\s+Function\s*\(/, label: "new Function() usage" },
  { pattern: /\b(?:document\.)?write\s*\(/, label: "document.write() usage" },
  { pattern: /\.innerHTML\s*=/, label: "innerHTML assignment" },
  { pattern: /\.outerHTML\s*=/, label: "outerHTML assignment" },
  { pattern: /\.insertAdjacentHTML\s*\(/, label: "insertAdjacentHTML() usage" }
];

for (const file of sourceFiles) {
  const content = read(file);

  for (const item of forbiddenPatterns) {
    if (item.pattern.test(content)) {
      fail(`${file}: found prohibited pattern: ${item.label}`);
    }
  }

  if (file.endsWith(".html")) {
    const inlineHandler = /<[^>]+\son[a-z]+\s*=/i;
    if (inlineHandler.test(content)) {
      fail(`${file}: inline event-handler attribute found`);
    }

    const externalScript = /<script\b[^>]*\bsrc\s*=\s*["']https?:\/\//i;
    if (externalScript.test(content)) {
      fail(`${file}: externally hosted executable script found`);
    }
  }
}

try {
  const manifest = JSON.parse(read("manifest.json"));
  if (!manifest.name || !manifest.start_url || !manifest.scope) {
    fail("manifest.json: required PWA fields are missing");
  }
} catch (error) {
  fail(`manifest.json: invalid JSON (${error.message})`);
}

const worker = read("service-worker.js");
for (const required of [
  "APP_URL_SET",
  "response.redirected",
  "response.type === \"opaque\"",
  "hasExpectedContentType",
  "trivion-cache-"
]) {
  if (!worker.includes(required)) {
    fail(`service-worker.js: expected security control missing: ${required}`);
  }
}

if (failures.length > 0) {
  console.error("TRIVION security baseline: FAILED");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log("TRIVION security baseline: PASSED");
  console.log(`Checked ${sourceFiles.length} source files and the PWA manifest.`);
}
