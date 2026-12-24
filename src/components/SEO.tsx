import { useEffect } from "react";
import { RESORT } from "../data/resort";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
}

const SCHEMA_ID = "skjr-resort-jsonld";
const GA_SCRIPT_ID = "skjr-ga4-script";

export default function SEO({ title, description, path = "/" }: SEOProps) {
  useEffect(() => {
    const fullTitle = title.includes(RESORT.name)
      ? title
      : `${title} | ${RESORT.name}, ${RESORT.city}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string, createTag?: () => HTMLElement) => {
      let el = document.querySelector(selector);
      if (!el && createTag) {
        el = createTag();
        document.head.appendChild(el);
      }
      if (el) el.setAttribute(attr, value);
    };

    setMeta(
      'meta[name="description"]',
      "content",
      description,
      () => {
        const m = document.createElement("meta");
        m.setAttribute("name", "description");
        return m;
      }
    );

    setMeta(
      'meta[property="og:title"]',
      "content",
      fullTitle,
      () => {
        const m = document.createElement("meta");
        m.setAttribute("property", "og:title");
        return m;
      }
    );

    setMeta(
      'meta[property="og:description"]',
      "content",
      description,
      () => {
        const m = document.createElement("meta");
        m.setAttribute("property", "og:description");
        return m;
      }
    );

    // JSON-LD Resort / Hotel schema
    let schemaEl = document.getElementById(SCHEMA_ID);
    if (!schemaEl) {
      schemaEl = document.createElement("script");
      schemaEl.id = SCHEMA_ID;
      schemaEl.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaEl);
    }

    const schema = {
      "@context": "https://schema.org",
      "@type": "Resort",
      name: RESORT.name,
      description,
      telephone: RESORT.phoneDisplay,
      url: `${window.location.origin}${path}`,
      image: `${window.location.origin}/media/resort-wide-bluehour.jpg`,
      priceRange: "₹2800 - ₹5500",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gandhi Chowk, By Pass Road, Sevagram",
        addressLocality: RESORT.city,
        addressRegion: RESORT.state,
        postalCode: RESORT.postalCode,
        addressCountry: "IN",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: RESORT.googleReviews.rating,
        reviewCount: "320",
      },
    };
    schemaEl.textContent = JSON.stringify(schema);

    // Optional GA4 hook if VITE_GA_ID is configured
    if (RESORT.gaId && !RESORT.gaId.includes("XXXX") && !document.getElementById(GA_SCRIPT_ID)) {
      const s = document.createElement("script");
      s.id = GA_SCRIPT_ID;
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(RESORT.gaId)}`;
      document.head.appendChild(s);

      const inline = document.createElement("script");
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${RESORT.gaId}');`;
      document.head.appendChild(inline);
    }
  }, [title, description, path]);

  return null;
}
