import { useEffect } from "react";
import { RESORT } from "../data/resort";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildResortSchema,
} from "./StructuredData";

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
  breadcrumbs?: { name: string; path: string }[];
}

const GA_SCRIPT_ID = "skjr-ga4-script";

export default function SEO({
  title,
  description,
  path = "/",
  ogImage,
  noIndex = false,
  breadcrumbs,
}: SEOProps) {
  const fullTitle =
    title.includes("Shri Krishna") || title.includes("Shree Krishna")
      ? title
      : `${title} | Shree Krishna Jungle Resort, Khajuraho`;

  usePageMeta({
    title: fullTitle,
    description,
    path,
    ogImage,
    noIndex,
  });

  useEffect(() => {
    if (
      RESORT.gaId &&
      !RESORT.gaId.includes("XXXX") &&
      !document.getElementById(GA_SCRIPT_ID)
    ) {
      const s = document.createElement("script");
      s.id = GA_SCRIPT_ID;
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(RESORT.gaId)}`;
      document.head.appendChild(s);

      const inline = document.createElement("script");
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${RESORT.gaId}');`;
      document.head.appendChild(inline);
    }
  }, []);

  const defaultBreadcrumbs =
    path !== "/" && !noIndex
      ? breadcrumbs || [
          { name: "Home", path: "/" },
          { name: title, path },
        ]
      : null;

  return (
    <>
      <JsonLd id="skjr-resort-jsonld" schema={buildResortSchema()} />
      {defaultBreadcrumbs && (
        <JsonLd
          id="skjr-breadcrumb-jsonld"
          schema={buildBreadcrumbSchema(defaultBreadcrumbs)}
        />
      )}
    </>
  );
}
