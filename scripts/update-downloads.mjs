// Refreshes download counts in index.html.
// <b data-dl="obsidian:ID"> or <b data-dl="curseforge:SLUG">. Totals: <b data-dl-total="">, ="obsidian", ="curseforge".
import { readFile, writeFile } from "node:fs/promises";

const FILE = new URL("../index.html", import.meta.url);
const OBSIDIAN_STATS = "https://raw.githubusercontent.com/obsidianmd/obsidian-releases/master/community-plugin-stats.json";
const CURSEFORGE = (slug) => `https://api.cfwidget.com/minecraft/mc-mods/${slug}`;

async function getJson(url) {
  const res = await fetch(url, { headers: { "User-Agent": "portfolio-download-counts" } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

async function count(key, obsidian) {
  const [src, id] = key.split(":");
  if (src === "obsidian") return obsidian[id]?.downloads;
  if (src === "curseforge") return (await getJson(CURSEFORGE(id))).downloads?.total;
  throw new Error(`Unknown source: ${key}`);
}

const fmt = (n) => n.toLocaleString("en-US");
const parse = (s) => Number(s.replace(/,/g, ""));

let html = await readFile(FILE, "utf8");
const obsidian = await getJson(OBSIDIAN_STATS);
const totals = { "": 0, obsidian: 0, curseforge: 0 };

const items = [...html.matchAll(/<b data-dl="([^"]+)">([\d,]+)<\/b>/g)];
for (const [tag, key, old] of items) {
  let n;
  try {
    n = await count(key, obsidian);
  } catch (e) {
    console.warn(`${key}: ${e.message}, keeping ${old}`);
  }
  if (!Number.isFinite(n)) n = parse(old);
  html = html.replace(tag, `<b data-dl="${key}">${fmt(n)}</b>`);
  totals[""] += n;
  totals[key.split(":")[0]] += n;
  console.log(`${key}: ${n}`);
}

html = html.replace(/<b data-dl-total="(\w*)">[\d,]+<\/b>/g, (_, k) => `<b data-dl-total="${k}">${fmt(totals[k])}</b>`);
await writeFile(FILE, html);
