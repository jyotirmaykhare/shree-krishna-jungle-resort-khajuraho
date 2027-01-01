import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory } from "../data/gallery";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const items = useMemo(
    () =>
      activeCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((g) => g.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, items.length]);

  const showPrev = () => {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  };

  const showNext = () => {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
  };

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

      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`min-h-[42px] border px-4 text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  activeCategory === cat
                    ? "border-[#9E3B2B] bg-[#9E3B2B] font-semibold text-[#FAF6EF]"
                    : "border-[#704E2A]/25 bg-[#F3ECE0] text-[#53493E] hover:border-[#9E3B2B] hover:text-[#9E3B2B]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Grid with Featured Wide Anchor Frames */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => {
              const isFeatured = activeCategory === "All" && idx % 7 === 0 && items.length > 4;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden bg-[#1C261F] text-left shadow-sm ${
                    isFeatured
                      ? "aspect-[4/3] sm:col-span-2 sm:aspect-[16/9] lg:col-span-2"
                      : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C261F]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#FAF6EF]">
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#E7C658]">
                      {item.category}
                    </span>
                    <p className={`mt-1 font-serif ${isFeatured ? "text-2xl md:text-3xl" : "text-xl"}`}>
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal (Scroll Lock + Counter + Swipe + Inquiry CTA) */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[75] flex flex-col items-center justify-center bg-[#1C261F]/96 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIdx(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 48) {
              if (delta < 0) showNext();
              else showPrev();
            }
          }}
        >
          {/* Top Bar */}
          <div
            className="mb-4 flex w-full max-w-5xl items-center justify-between text-[#FAF6EF]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#E7C658] tabular-nums">
              {lightboxIdx + 1} / {items.length} · {activePhoto.category}
            </span>
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIdx(null)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF6EF]/35 text-[#FAF6EF] transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image + Desktop Side Arrows */}
          <div
            className="relative flex w-full max-w-6xl items-center justify-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous image"
              onClick={showPrev}
              className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#FAF6EF]/35 bg-[#1C261F]/70 text-[#FAF6EF] transition-colors hover:border-[#E7C658] hover:text-[#E7C658] md:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full max-w-4xl text-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="mx-auto max-h-[62vh] w-auto object-contain shadow-2xl sm:max-h-[70vh]"
              />
              <p className="mt-4 font-serif text-2xl text-[#FAF6EF]">{activePhoto.title}</p>
              <p className="mt-1 text-xs text-[#E8DFD0]/75">{activePhoto.caption}</p>

              {/* Mobile Non-Overlapping Controls */}
              <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={showPrev}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#FAF6EF]/35 px-4 text-xs uppercase tracking-[0.16em] text-[#FAF6EF]"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={showNext}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#FAF6EF]/35 px-4 text-xs uppercase tracking-[0.16em] text-[#FAF6EF]"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <Link
                to="/rooms"
                onClick={() => setLightboxIdx(null)}
                className="mt-5 inline-flex items-center gap-2 border-b border-[#E7C658]/60 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E7C658] transition-colors hover:border-[#FAF6EF] hover:text-[#FAF6EF]"
              >
                Love this setting? Check dates
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={showNext}
              className="hidden h-11 w-11 shrink-0 items-center justify-center border border-[#FAF6EF]/35 bg-[#1C261F]/70 text-[#FAF6EF] transition-colors hover:border-[#E7C658] hover:text-[#E7C658] md:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
