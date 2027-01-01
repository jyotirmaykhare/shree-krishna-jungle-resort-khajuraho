import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const INDEXNOW_KEY = "82c5e910f5e360c3cea6d091eabff93f";

function loadSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL.replace(/\/+$/, "");
  for (const envFile of [".env.local", ".env"]) {
    const p = path.join(rootDir, envFile);
    if (!fs.existsSync(p)) continue;
    const match = fs.readFileSync(p, "utf8").match(/^VITE_SITE_URL\s*=\s*(.+)$/m);
    if (match && match[1]) {
      return match[1].trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
    }
  }
  return "https://shree-krishna-jungle-resort-khajura.vercel.app";
}

const SITE_URL = loadSiteUrl();
const host = new URL(SITE_URL).hostname;
const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  console.error("Missing public/sitemap.xml — run npm run build first.");
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error("No <loc> URLs found in public/sitemap.xml.");
  process.exit(1);
}

const payload = { host, key: INDEXNOW_KEY, keyLocation, urlList };

console.log(`Submitting ${urlList.length} URLs to IndexNow for host=${host}...`);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const body = await res.text();
console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
if (body) console.log(body);

if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
