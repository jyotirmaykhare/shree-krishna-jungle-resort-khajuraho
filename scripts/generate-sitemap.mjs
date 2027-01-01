import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

function loadEnvSiteUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL;
  for (const envFile of [".env.local", ".env"]) {
    const p = path.join(rootDir, envFile);
    if (!fs.existsSync(p)) continue;
    const match = fs
      .readFileSync(p, "utf8")
      .match(/^VITE_SITE_URL\s*=\s*(.+)$/m);
    if (match && match[1]) return match[1].trim().replace(/^["']|["']$/g, "");
  }
  return "https://shree-krishna-jungle-resort-khajura.vercel.app";
}

const SITE_URL = loadEnvSiteUrl().replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/rooms", changefreq: "weekly", priority: "0.9" },
  { path: "/weddings-events", changefreq: "monthly", priority: "0.9" },
  { path: "/dining", changefreq: "monthly", priority: "0.8" },
  { path: "/explore", changefreq: "monthly", priority: "0.8" },
  { path: "/gallery", changefreq: "monthly", priority: "0.7" },
  { path: "/festivals", changefreq: "monthly", priority: "0.7" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "weekly", priority: "0.8" },
];

// Dynamically parse published blog slugs & dates from src/data/blogPosts.ts
function parseBlogPosts() {
  const blogFile = path.join(rootDir, "src", "data", "blogPosts.ts");
  if (!fs.existsSync(blogFile)) return [];
  const src = fs.readFileSync(blogFile, "utf8");
  const posts = [];
  const regex =
    /slug:\s*"([^"]+)"[\s\S]*?publishedDate:\s*"([^"]+)"/g;
  let m;
  while ((m = regex.exec(src)) !== null) {
    posts.push({ path: `/blog/${m[1]}`, lastmod: m[2], changefreq: "monthly", priority: "0.7" });
  }
  return posts;
}

const blogRoutes = parseBlogPosts();
const allRoutes = [
  ...STATIC_ROUTES.map((r) => ({ ...r, lastmod: TODAY })),
  ...blogRoutes,
];

// 1. public/sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");

// 2. public/robots.txt (explicit AI crawler access, never blocking /assets/, .js, or .css)
const robotsTxt = `User-agent: *
Allow: /
Allow: /llms.txt
Allow: /assets/
Disallow: /admin
Disallow: /admin/login
Disallow: /login
Disallow: /api/

User-agent: GPTBot
Allow: /
Allow: /llms.txt
Disallow: /admin

User-agent: PerplexityBot
Allow: /
Allow: /llms.txt
Disallow: /admin

User-agent: ClaudeBot
Allow: /
Allow: /llms.txt
Disallow: /admin

User-agent: Google-Extended
Allow: /
Allow: /llms.txt
Disallow: /admin

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(publicDir, "robots.txt"), robotsTxt, "utf8");

// 3. public/llms.txt (GEO standard brief using exact SITE_URL)
const llmsTxt = `# Shree Krishna Jungle Resort — Khajuraho

> Heritage cottage duplex resort, pure vegetarian dining, and open-air destination wedding venue located near the UNESCO temples of Khajuraho and Panna National Park, Madhya Pradesh, India.

## Property Overview
- **Official Name:** Shree Krishna Jungle Resort (also referenced as Shri Krishna Jungle Resort)
- **Website:** ${SITE_URL}
- **Address:** Gandhi Chowk, By Pass Road, Sevagram, Khajuraho, Madhya Pradesh 471606, India
- **Geo Coordinates:** 24.8418403° N, 79.9286044° E
- **Phone / WhatsApp:** +91 62327 81184
- **Email:** reservations@shrikrishnajungleresort.com
- **Google Maps:** https://maps.app.goo.gl/WQLnsDzdc4C8BXXQ9
- **Facebook:** https://www.facebook.com/people/Shreekrishnajungleresort-Hoteljungleresortkhajuraho/61555825492307/

## Ideal For
- Families & couples visiting the UNESCO Khajuraho Group of Monuments
- Wildlife travelers heading to Panna National Park & Tiger Reserve
- Destination weddings, receptions, and multi-day family gatherings under open skies

## Distances & Connectivity
- **UNESCO Western Group of Temples:** ~2.5 km (8 minutes by car)
- **Khajuraho Airport (HJR):** ~5 km (12 minutes)
- **Khajuraho Railway Station (KURJ):** ~7 km (15 minutes)
- **Eastern & Southern Temple Groups:** ~3 km
- **Raneh Falls Canyon:** ~20 km (30 minutes)
- **Panna National Park (Madla Gate):** ~25 km (35–40 minutes)
- **Pandav Falls:** ~35 km

## Rooms & Direct Tariffs (INR / Night)
- **Cottage Duplex Non-Standard Room:** ₹2,000 / night (Sleeps 2, double bed, terracotta balcony seating, AC, Wi-Fi)
- **Cottage Duplex Room:** ₹2,500 / night (Sleeps 2, king bed, garden window view, AC, Wi-Fi)
- **Cottage Duplex Non-Standard Suite Room:** ₹5,500 / night (Sleeps 3, spacious sofa lounge, AC, Wi-Fi)
- **Cottage Duplex Suite Room:** ₹6,000 / night (Sleeps 4, carved four-poster canopy bed, private shaded veranda, AC, Wi-Fi)
- **Meal Plans:** EP (Room Only), CP (Breakfast +₹450/guest), MAP (Breakfast & Dinner +₹1,100/guest), AP (All Meals +₹1,650/guest)

## Dining — The Courtyard Kitchen (100% Pure Vegetarian)
- Serves pure vegetarian North Indian cuisine, Bundelkhandi specialties (Bafla & Dal Thali, Bundeli Kadhi Pakora, Sannatta Raita & Bharta, Khajuraho Sweet Malpua), and beverages (Masala Kulhad Chai, Kesariya Lassi).
- Timings: Breakfast (7:30–10:30 AM), Lunch (12:30–3:30 PM), Evening Tea (4:30–6:30 PM), Dinner (7:30–10:30 PM).

## Weddings & Event Venues
- **Grand Celebration Lawn:** Up to 450 guests floating (280 banquet seating)
- **Heritage Courtyard:** Up to 180 guests
- **Indoor Banquet Hall:** Up to 150 guests
- Pure vegetarian catering packages and full-resort wedding buyouts available upon inquiry.

## Check-in, Check-out & Cancellation Policy
- **Check-in:** 12:00 PM | **Check-out:** 11:00 AM
- **Free Cancellation:** Up to 48 hours before check-in (12:00 PM) for 100% refund of advance paid.
- **Partial Charge:** 24 to 48 hours before check-in incurs 50% of the first night's room rate.
- **Late Cancellation / No Show:** Less than 24 hours before check-in or no-show incurs 100% of the first night's room rate.
- Direct booking via WhatsApp (+91 62327 81184) or phone — no online payment gateway.

## Main Pages
- Home: ${SITE_URL}/
- Rooms & Tariffs: ${SITE_URL}/rooms
- Dining (Pure Veg): ${SITE_URL}/dining
- Weddings & Events: ${SITE_URL}/weddings-events
- Seasonal Gatherings: ${SITE_URL}/festivals
- Gallery: ${SITE_URL}/gallery
- Explore Khajuraho: ${SITE_URL}/explore
- Travel & Wedding Blog: ${SITE_URL}/blog
- About & Policy: ${SITE_URL}/about
- Contact & Directions: ${SITE_URL}/contact
`;
fs.writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");

console.log(`Generated sitemap.xml (${allRoutes.length} URLs), robots.txt, and llms.txt for ${SITE_URL}`);
