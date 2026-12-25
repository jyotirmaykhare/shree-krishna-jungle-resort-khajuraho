import { useEffect } from "react";
import { RESORT } from "../data/resort";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../hooks/usePageMeta";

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

export function buildResortSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Resort", "LodgingBusiness"],
    name: "Shree Krishna Jungle Resort",
    alternateName: RESORT.name,
    description:
      "A serene heritage jungle resort in Khajuraho offering cottage duplex stays, pure vegetarian dining, and open-air destination weddings near the UNESCO temples and Panna National Park.",
    url: SITE_URL,
    image: [
      DEFAULT_OG_IMAGE,
      `${SITE_URL}/media/resort/resort-facade-sunny.jpg`,
      `${SITE_URL}/media/resort/wedding-arch-bluehour.jpg`,
      `${SITE_URL}/media/resort/room-cottage-canopy.jpg`,
    ],
    telephone: "+91 62327 81184",
    email: RESORT.email,
    priceRange: "₹2,000 - ₹6,000",
    checkinTime: "12:00",
    checkoutTime: "11:00",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gandhi Chowk, By Pass Road, Sevagram",
      addressLocality: "Khajuraho",
      addressRegion: "Madhya Pradesh",
      postalCode: "471606",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESORT.coordinates.lat,
      longitude: RESORT.coordinates.lng,
    },
    hasMap: RESORT.mapsSearchUrl,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RESORT.googleReviews.rating,
      reviewCount: "320",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Jungle View & Garden Lawns", value: true },
      { "@type": "LocationFeatureSpecification", name: "Open-Air Wedding & Event Lawn", value: true },
      { "@type": "LocationFeatureSpecification", name: "Pure Vegetarian Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free On-Site Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air-Conditioned Cottage Duplex Rooms", value: true },
    ],
    sameAs: [RESORT.socials.facebook, RESORT.mapsSearchUrl],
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
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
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
      name: "Shree Krishna Jungle Resort",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Shree Krishna Jungle Resort",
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
