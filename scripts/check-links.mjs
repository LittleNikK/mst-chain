import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const APP_DIR = path.join(SRC_DIR, "app");

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const files = walk(SRC_DIR);
const hrefRegex = /(?:href\s*[:=]\s*["'])(\/[^"']*)["']/g;
const discovered = new Map();

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    const rawHref = match[1];
    const cleanPath = rawHref.split("#")[0].split("?")[0] || "/";
    if (!discovered.has(cleanPath)) {
      discovered.set(cleanPath, []);
    }
    discovered.get(cleanPath).push({
      file: path.relative(ROOT, file),
      rawHref,
    });
  }
}

let hasError = false;
const routes = Array.from(discovered.keys()).sort();

for (const route of routes) {
  const segments = route === "/" ? [] : route.replace(/^\/+|\/+$/g, "").split("/");
  const pageFile = path.join(APP_DIR, ...segments, "page.tsx");
  if (!fs.existsSync(pageFile)) {
    hasError = true;
    console.error(`MISSING ROUTE: ${route} -> expected ${path.relative(ROOT, pageFile)}`);
    for (const ref of discovered.get(route)) {
      console.error(`  referenced in ${ref.file} (${ref.rawHref})`);
    }
  } else {
    console.log(`OK: ${route} -> ${path.relative(ROOT, pageFile)}`);
  }
}

if (hasError) {
  process.exit(1);
}

console.log(`\nVerified ${routes.length} unique internal route(s). All map to existing page.tsx files.`);
