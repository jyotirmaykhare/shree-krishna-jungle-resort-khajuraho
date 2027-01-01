import { useEffect } from "react";
import { SITE_URL, DEFAULT_OG_IMAGE, RESORT_NAP } from "../config/seoConfig";

interface JsonLdProps {
  id: string;
  schema: Record<string, unknown>;
}

export function JsonLd({ id, schema }: JsonLdProps) {
  useEffect(() => {
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(schema);

    return () => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
    };
  }, [id, schema]);

  return null;
}

/** Global factual Resort / Hotel / LodgingBusiness entity schema (no unverified ratings). */
export function buildResortSchema() {
  const sameAs = [RESORT_NAP.socials.facebook, RESORT_NAP.mapsUrl].filter(
    (u) => Boolean(u) && !u.endsWith("://instagram.com")
  );

  return {
    "@context": "https://schema.org",
    "@type": ["Resort", "Hotel", "LodgingBusiness"],
    name: RESORT_NAP.name,
    alternateName: RESORT_NAP.alternateName,
    description:
      "Heritage cottage duplex resort in Khajuraho offering air-conditioned rooms and suites, pure vegetarian dining, and open-air destination wedding lawns 2.5 km from the UNESCO temples and 25 km from Panna National Park.",
    url: SITE_URL,
    image: [
      DEFAULT_OG_IMAGE,
      `${SITE_URL}/media/resort/resort-facade-sunny.jpg`,
      `${SITE_URL}/media/resort/wedding-arch-bluehour.jpg`,
      `${SITE_URL}/media/resort/room-cottage-canopy.jpg`,
    ],
    telephone: RESORT_NAP.phone,
    email: RESORT_NAP.email,
    priceRange: RESORT_NAP.priceRange,
    checkinTime: RESORT_NAP.checkinTime,
    checkoutTime: RESORT_NAP.checkoutTime,
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: RESORT_NAP.streetAddress,
      addressLocality: RESORT_NAP.locality,
      addressRegion: RESORT_NAP.region,
      postalCode: RESORT_NAP.postalCode,
      addressCountry: RESORT_NAP.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESORT_NAP.geo.latitude,
      longitude: RESORT_NAP.geo.longitude,
    },
    hasMap: RESORT_NAP.mapsUrl,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Open-Air Wedding & Celebration Lawn", value: true },
      { "@type": "LocationFeatureSpecification", name: "Garden Courtyard & Lit Walkways", value: true },
      { "@type": "LocationFeatureSpecification", name: "Pure Vegetarian Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air-Conditioned Cottage Duplex Rooms", value: true },
    ],
    sameAs,
  };
}

/** EventVenue schema for the Weddings & Events page. */
export function buildEventVenueSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: `${RESORT_NAP.name} — Wedding Lawn & Courtyard`,
    description:
      "Open-air destination wedding lawn (up to 450 guests), heritage courtyard (up to 180 guests), and indoor banquet hall (up to 150 guests) with pure vegetarian catering and on-site cottage duplex stays in Khajuraho.",
    url: `${SITE_URL}/weddings-events`,
    maximumAttendeeCapacity: 450,
    telephone: RESORT_NAP.phone,
    image: `${SITE_URL}/media/resort/wedding-arch-bluehour.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: RESORT_NAP.streetAddress,
      addressLocality: RESORT_NAP.locality,
      addressRegion: RESORT_NAP.region,
      postalCode: RESORT_NAP.postalCode,
      addressCountry: RESORT_NAP.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESORT_NAP.geo.latitude,
      longitude: RESORT_NAP.geo.longitude,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildBlogPostingSchema(post: {
  slug: string;
  title: string;
  metaDescription: string;
  publishedDate: string;
  coverImage: string;
  keywords: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    keywords: post.keywords.join(", "),
    author: {
      "@type": "Organization",
      name: RESORT_NAP.name,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: RESORT_NAP.name,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/favicon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}
