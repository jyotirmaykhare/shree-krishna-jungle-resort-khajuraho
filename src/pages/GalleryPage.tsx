import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory } from "../data/gallery";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = useMemo(
    () =>
      activeCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((g) => g.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, items.length]);

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <>
      <SEO
        title="Gallery"
        description="Browse photos of Shree Krishna Jungle Resort in Khajuraho — blue-hour walkways, celebration lawns, weddings, rooms, and evening dining."
        path="/gallery"
      />

      <PageHero
        eyebrow="Photo Gallery"
        title="Scenes From the Courtyard"
        subtitle="Filter by moment and tap any photograph to view it full-screen."
        image="/media/resort/pathway-lights-dusk.webp"
      />

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-2.5 mb-12">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  activeCategory === cat
                    ? "bg-[#B47B2B] text-[#FAF6EF] font-semibold hover:bg-[#C45B3E]"
                    : "border border-[#704E2A]/28 text-[#3E463F] hover:border-amber-gold hover:text-terracotta"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-[#1F2A24] text-left shadow-md"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bluehour/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 text-[#FAF6EF]">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-amber-gold">
                    {item.category}
                  </span>
                  <p className="mt-1 font-serif text-xl">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1A241E]/95 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-5 top-5 rounded-full border border-[#FAF6EF]/35 p-2 text-[#FAF6EF] hover:border-amber-gold hover:text-amber-gold"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
            }}
            className="absolute left-4 rounded-full border border-[#FAF6EF]/35 bg-[#1F2A24]/60 p-2.5 text-[#FAF6EF] hover:border-amber-gold hover:text-amber-gold"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="max-w-5xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl"
            />
            <p className="mt-4 font-serif text-2xl text-[#FAF6EF]">{activePhoto.title}</p>
            <p className="mt-1 text-xs text-[#FAF6EF]/70">{activePhoto.caption}</p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % items.length);
            }}
            className="absolute right-4 rounded-full border border-[#FAF6EF]/35 bg-[#1F2A24]/60 p-2.5 text-[#FAF6EF] hover:border-amber-gold hover:text-amber-gold"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
