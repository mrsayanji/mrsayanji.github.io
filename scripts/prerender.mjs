// Builds the deployable site into _site/ with every page's text written into
// the HTML, so search engines and AI crawlers that don't run JavaScript can
// read it. Visitors' browsers still run content.js as before.
// Run by .github/workflows/pages.yml on every push. You never run this by hand.
import { JSDOM } from "jsdom";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "_site");
const PAGES = [["index.html", "content.js"], ["suite.html", "suite-content.js"]];
const SKIP = new Set([".git", ".github", "scripts", "_site", "node_modules", "package.json", "package-lock.json", ".gitignore", ".DS_Store"]);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const f of fs.readdirSync(ROOT)) {
  if (SKIP.has(f) || f.endsWith(".md")) continue;
  fs.cpSync(path.join(ROOT, f), path.join(OUT, f), { recursive: true });
}

const TW = /<script src="https:\/\/cdn\.tailwindcss\.com[^"]*"><\/script>/;

for (const [page, data] of PAGES) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  const tw = html.match(TW)?.[0];
  const tag = `<script src="${data}"></script>`;
  if (!tw || !html.includes(tag)) throw new Error(`${page}: expected script tags not found`);
  const dataJs = fs.readFileSync(path.join(ROOT, data), "utf8");
  const exec = html.replace(tw, '<meta name="__tw">')
    .replace(tag, () => `<script id="__data">${dataJs}</script>`);

  const errors = [];
  const vc = new (await import("jsdom")).VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  const dom = new JSDOM(exec, { runScripts: "dangerously", pretendToBeVisual: true,
    url: "https://mrsayanji.github.io/" + page, virtualConsole: vc });
  await new Promise((r) => setTimeout(r, 100));
  const d = dom.window.document;
  if (errors.length) throw new Error(`${page}: script error: ${errors.join(" | ")}`);
  if (/has an error/.test(d.querySelector("main")?.textContent ?? "")) throw new Error(`${page}: ${data} failed to load`);
  // Leave the entrance animation to run live in the browser.
  d.querySelectorAll(".is-in, .done").forEach((el) => el.classList.remove("is-in", "done"));

  let out = dom.serialize()
    .replace('<meta name="__tw">', tw)
    .replace(/<script id="__data">[\s\S]*?<\/script>/, () => tag);
  const words = d.querySelector("main")?.textContent.trim().split(/\s+/).length ?? 0;
  if (words < 50) throw new Error(`${page}: only ${words} words rendered`);
  fs.writeFileSync(path.join(OUT, page), out);
  dom.window.close();
  console.log(`${page}: ${words} words written into the HTML`);
}
