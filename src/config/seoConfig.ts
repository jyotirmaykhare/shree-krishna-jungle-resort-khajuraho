/**
 * Single Source of Truth for all SEO, Local SEO, Open Graph, and GEO metadata.
 *
 * Switching from `.vercel.app` to a custom `.com` / `.in` domain later requires
 * ONLY setting `VITE_SITE_URL=https://yourdomain.com` in Vercel Environment Variables
 * and redeploying (`scripts/generate-sitemap.mjs` also reads `VITE_SITE_URL` at build time).
 */

const rawSiteUrl =
  (import.meta.env?.VITE_SITE_URL as string | undefined) ||
  "https://shree-krishna-jungle-resort-khajura.vercel.app";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg?v=2`;

export const RESORT_NAP = {
  name: "Shree Krishna Jungle Resort",
  alternateName: "Shri Krishna Jungle Resort",
  streetAddress: "Gandhi Chowk, By Pass Road, Sevagram",
  locality: "Khajuraho",
  region: "Madhya Pradesh",
  postalCode: "471606",
  country: "IN",
  fullAddress:
    "Gandhi Chowk, By Pass Road, Sevagram, Khajuraho, Madhya Pradesh 471606, India",
  phone: "+91 62327 81184",
  whatsapp: "916232781184",
  email: "reservations@shrikrishnajungleresort.com",
  checkinTime: "12:00",
  checkoutTime: "11:00",
  priceRange: "₹2,000 - ₹6,000",
  // Verified from https://maps.app.goo.gl/WQLnsDzdc4C8BXXQ9
  geo: {
    latitude: 24.8418403,
    longitude: 79.9286044,
  },
  mapsUrl: "https://maps.app.goo.gl/WQLnsDzdc4C8BXXQ9",
  socials: {
    facebook:
      "https://www.facebook.com/people/Shreekrishnajungleresort-Hoteljungleresortkhajuraho/61555825492307/",
    // TODO: Replace with exact official Instagram profile URL once available
    instagram: "https://instagram.com",
  },
} as const;

export const NEARBY_LANDMARKS = [
  {
    name: "Western Group of Temples, Khajuraho",
    distance: "2.5 km",
    driveTime: "8 min drive",
    note: "UNESCO World Heritage sandstone temples & Sound and Light Show.",
  },
  {
    name: "Panna National Park (Madla Gate)",
    distance: "25 km",
    driveTime: "35–40 min drive",
    note: "Tiger reserve jeep safaris along the Ken River gorge.",
  },
  {
    name: "Khajuraho Airport (HJR)",
    distance: "5 km",
    driveTime: "12 min drive",
    note: "Direct flight connectivity with easy bypass road access.",
  },
  {
    name: "Khajuraho Railway Station (KURJ)",
    distance: "7 km",
    driveTime: "15 min drive",
    note: "Connected to Delhi, Varanasi, Jhansi & Bhopal rail corridors.",
  },
] as const;

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string[];
  canonicalPath: string;
  ogType: "website" | "article";
  noIndex: boolean;
}

export const SEO_ROUTES: Record<string, RouteSeoMeta> = {
  "/": {
    title: "Shree Krishna Jungle Resort | Resort in Khajuraho",
    description:
      "Stay at Shree Krishna Jungle Resort in Khajuraho. Cottage duplex rooms from ₹2,000, pure-veg dining & wedding lawn 2.5 km from temples. Inquire directly.",
    keywords: [
      "Shree Krishna Jungle Resort",
      "resort in Khajuraho",
      "jungle resort in Khajuraho",
      "best resort near Khajuraho temples",
      "resort near Panna National Park",
    ],
    canonicalPath: "/",
    ogType: "website",
    noIndex: false,
  },
  "/rooms": {
    title: "Cottage Duplex Rooms in Khajuraho | Shree Krishna Resort",
    description:
      "Book Cottage Duplex rooms & suites (₹2,000–₹6,000/night) near Khajuraho temples with AC, Wi-Fi, EP/CP/MAP/AP meal plans & balcony views. Request on WhatsApp.",
    keywords: [
      "rooms in Khajuraho",
      "cottage duplex Khajuraho",
      "luxury stay near Panna National Park",
      "Shree Krishna Jungle Resort tariffs",
    ],
    canonicalPath: "/rooms",
    ogType: "website",
    noIndex: false,
  },
  "/dining": {
    title: "Pure-Veg Restaurant in Khajuraho | The Courtyard Kitchen",
    description:
      "Enjoy pure vegetarian North Indian meals, Bundelkhandi thalis & kulhad masala chai at The Courtyard Kitchen inside Shree Krishna Jungle Resort, Khajuraho.",
    keywords: [
      "pure veg restaurant Khajuraho",
      "Bundelkhandi food Khajuraho",
      "The Courtyard Kitchen",
    ],
    canonicalPath: "/dining",
    ogType: "website",
    noIndex: false,
  },
  "/weddings-events": {
    title: "Destination Wedding Venue Khajuraho | Shree Krishna Resort",
    description:
      "Host open-air weddings, receptions & corporate retreats in Khajuraho with a 450-guest lawn, cottage stays & pure-veg catering. Download a PDF quote today.",
    keywords: [
      "destination wedding venue Khajuraho",
      "wedding lawn Khajuraho",
      "marriage garden Khajuraho",
      "event resort Khajuraho",
    ],
    canonicalPath: "/weddings-events",
    ogType: "website",
    noIndex: false,
  },
  "/festivals": {
    title: "Seasonal Stays & Dinners Khajuraho | Shree Krishna Resort",
    description:
      "Celebrate Diwali, Holi, New Year's Eve & quiet private garden dinners surrounded by lit walkways at Shree Krishna Jungle Resort, Khajuraho. Inquire direct.",
    keywords: [
      "Diwali stay Khajuraho",
      "Holi Khajuraho resort",
      "New Year Khajuraho",
    ],
    canonicalPath: "/festivals",
    ogType: "website",
    noIndex: false,
  },
  "/gallery": {
    title: "Resort Photo Gallery | Shree Krishna Jungle Resort",
    description:
      "Browse real photos of red-and-cream terracotta balconies, cottage duplex rooms, pure-veg dining hall, garden walkways & wedding lawn setups in Khajuraho.",
    keywords: [
      "Shree Krishna Jungle Resort photos",
      "Khajuraho resort gallery",
      "Khajuraho cottage photos",
    ],
    canonicalPath: "/gallery",
    ogType: "website",
    noIndex: false,
  },
  "/explore": {
    title: "Explore Khajuraho & Panna Guide | Shree Krishna Resort",
    description:
      "Plan visits to UNESCO Khajuraho temples, Sound & Light Show, Raneh Falls Canyon, Pandav Falls & Panna National Park from our Sevagram resort.",
    keywords: [
      "places to visit in Khajuraho",
      "Khajuraho temples distance",
      "Panna National Park safari stay",
    ],
    canonicalPath: "/explore",
    ogType: "website",
    noIndex: false,
  },
  "/about": {
    title: "About Us & Guest Policy | Shree Krishna Jungle Resort",
    description:
      "Learn the story of Shree Krishna Jungle Resort, our terracotta heritage architecture, warm Khajuraho hospitality & transparent 48-hour cancellation policy.",
    keywords: [
      "about Shree Krishna Jungle Resort",
      "cancellation policy Khajuraho resort",
    ],
    canonicalPath: "/about",
    ogType: "website",
    noIndex: false,
  },
  "/contact": {
    title: "Contact & Directions | Shree Krishna Jungle Resort",
    description:
      "Reach Shree Krishna Jungle Resort at +91 62327 81184 on By Pass Road, Sevagram, Khajuraho. View exact Google Maps pin, phone & direct WhatsApp inquiry.",
    keywords: [
      "Shree Krishna Jungle Resort contact",
      "Shree Krishna Jungle Resort address",
      "Khajuraho resort phone number",
    ],
    canonicalPath: "/contact",
    ogType: "website",
    noIndex: false,
  },
  "/blog": {
    title: "Khajuraho Travel & Wedding Blog | Shree Krishna Resort",
    description:
      "Read Khajuraho temple itineraries, Panna National Park safari tips, seasonal weather guides & destination wedding planning articles from our resort team.",
    keywords: [
      "Khajuraho travel blog",
      "Panna safari itinerary",
      "Khajuraho wedding guide",
    ],
    canonicalPath: "/blog",
    ogType: "website",
    noIndex: false,
  },
  "/admin/login": {
    title: "Admin Login | Shree Krishna Jungle Resort",
    description: "Protected staff sign-in portal for Shree Krishna Jungle Resort.",
    keywords: [],
    canonicalPath: "/admin/login",
    ogType: "website",
    noIndex: true,
  },
  "/admin": {
    title: "Admin Dashboard | Shree Krishna Jungle Resort",
    description: "Private operations console for Shree Krishna Jungle Resort.",
    keywords: [],
    canonicalPath: "/admin",
    ogType: "website",
    noIndex: true,
  },
};
