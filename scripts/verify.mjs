import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "index.html", "styles.css", "animations.css", "data.js",
  "i18n.js", "sanitize.js", "protect.js", "app.js", "animations.js",
];

async function exists(relativePath) {
  try { await access(path.join(root, relativePath)); return true; }
  catch { return false; }
}

for (const file of required) {
  if (!(await exists(file))) throw new Error(`Missing required project file: ${file}`);
}

const html = await readFile(path.join(root, "index.html"), "utf8");
const css = await Promise.all(["styles.css", "animations.css"].map(file => readFile(path.join(root, file), "utf8")));
const references = new Set();

for (const match of html.matchAll(/(?:src|href)=[\"']([^\"']+)[\"']/gi)) {
  const value = match[1].trim();
  if (!value || /^(?:[a-z]+:|\/|#)/i.test(value) || value.startsWith("data:")) continue;
  references.add(decodeURIComponent(value.split(/[?#]/, 1)[0]));
}
for (const source of css) {
  for (const match of source.matchAll(/url\(\s*[\"']?([^\"')]+)[\"']?\s*\)/gi)) {
    const rawValue = match[1].trim();
    let value = rawValue;
    try { value = decodeURIComponent(rawValue); } catch {}
    if (!value || /^(?:[a-z]+:|\/|#)/i.test(value) || value.startsWith("data:")) continue;
    references.add(value.split(/[?#]/, 1)[0]);
  }
}
for (const reference of references) {
  if (!(await exists(reference))) throw new Error(`Missing local resource: ${reference}`);
}

const scripts = ["data.js", "i18n.js", "sanitize.js", "protect.js", "app.js", "animations.js"];
for (const script of scripts) {
  const result = spawnSync(process.execPath, ["--check", path.join(root, script)], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(`JavaScript syntax check failed for ${script}:\n${result.stderr || result.stdout}`);
}

console.log(`EGO quality checks passed: ${required.length} required files, ${references.size} local references, ${scripts.length} JavaScript syntax checks.`);
