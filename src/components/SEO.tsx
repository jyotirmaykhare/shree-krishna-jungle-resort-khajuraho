import { useEffect } from "react";
import { RESORT } from "../data/resort";
import { SEO_ROUTES } from "../config/seoConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildResortSchema,
} from "./StructuredData";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
  breadcrumbs?: { name: string; path: string }[];
}

const GA_SCRIPT_ID = "skjr-ga4-script";

export default function SEO({
  title,
  description,
  path = "/",
  ogImage,
  ogType,
  noIndex,
  breadcrumbs,
}: SEOProps) {
  const registry = SEO_ROUTES[path];
  const resolvedTitle =
    registry?.title ||
    (title
      ? title.includes("Shri Krishna") || title.includes("Shree Krishna")
        ? title
        : `${title} | Shree Krishna Jungle Resort, Khajuraho`
      : "Shree Krishna Jungle Resort | Resort in Khajuraho");

  const resolvedDescription =
    registry?.description ||
    description ||
    "Heritage cottage duplex resort near Khajuraho temples and Panna National Park.";

  const resolvedNoIndex = noIndex ?? registry?.noIndex ?? false;
  const resolvedOgType = ogType ?? registry?.ogType ?? "website";

  usePageMeta({
    title: resolvedTitle,
    description: resolvedDescription,
    path,
    ogImage,
    ogType: resolvedOgType,
    keywords: registry?.keywords,
    noIndex: resolvedNoIndex,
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
    path !== "/" && !resolvedNoIndex
      ? breadcrumbs || [
          { name: "Home", path: "/" },
          { name: title || resolvedTitle.split("|")[0].trim(), path },
        ]
      : null;

  return (
    <>
      {!resolvedNoIndex && (
        <JsonLd id="skjr-resort-jsonld" schema={buildResortSchema()} />
      )}
      {defaultBreadcrumbs && (
        <JsonLd
          id="skjr-breadcrumb-jsonld"
          schema={buildBreadcrumbSchema(defaultBreadcrumbs)}
        />
      )}
    </>
  );
}
