import { useMemo, useState } from "react";
import { Clock, MessageCircle, Search, Sparkles } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { DINING_INFO, MENU_CATEGORIES, MENU_ITEMS, MenuCategory } from "../data/dining";
import { buildWhatsAppUrl } from "../data/resort";

const DINING_PHOTOS = [
  {
    src: "/media/resort/dining-hall-wide.jpg",
    alt: "Spacious indoor dining hall at Shree Krishna Jungle Resort",
  },
  {
    src: "/media/resort/dining-table-intimate.jpg",
    alt: "Intimate vegetarian dining table setup at The Courtyard Kitchen",
  },
  {
    src: "/media/resort/dining-hall-warm.jpg",
    alt: "Warm evening ambiance inside The Courtyard Kitchen",
  },
];

export default function DiningPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === "All" || item.category === activeCategory;
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [activeCategory, query]);

  const tableWhatsAppUrl = buildWhatsAppUrl(
    "Hello Shree Krishna Jungle Resort, I'd like to reserve a table / inquire about a group vegetarian dinner at The Courtyard Kitchen."
  );

  return (
    <>
      <SEO
        title="Restaurant & Menu"
        description="Explore The Courtyard Kitchen at Shree Krishna Jungle Resort, Khajuraho — 100% pure vegetarian Indian dining, Bundelkhandi Specials, and refreshing beverages."
        path="/dining"
      />

      <PageHero
        eyebrow="Dining"
        title={DINING_INFO.name}
        subtitle={DINING_INFO.subtitle}
        image="/media/resort/dining-hall-warm.jpg"
      />

      {/* Timings + Pure-Veg Guarantee Bar */}
      <section className="border-b border-[#704E2A]/20 bg-[#DDD1BC] px-6 py-8 md:px-10">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#704E2A]/18 pb-5">
            <div className="inline-flex items-center gap-3">
              {/* Traditional Indian Pure-Veg Symbol */}
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center border-2 border-[#1B6B3A] bg-[#FAF6EF]"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#1B6B3A]" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B6B3A]">
                  100% Pure Vegetarian Kitchen
                </p>
                <p className="text-xs text-[#53493E]">
                  Freshly prepared Bundelkhandi &amp; North Indian meals with Jain options on request.
                </p>
              </div>
            </div>

            <a
              href={tableWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#1C261F] px-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Reserve a Table</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {DINING_INFO.timings.map((t) => (
              <div key={t.service} className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9C6B21]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C261F]">
                    {t.service}
                  </p>
                  <p className="mt-0.5 text-xs text-[#53493E] tabular-nums">{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Dining Ambiance Photo Strip */}
      <section className="border-b border-[#704E2A]/18 bg-[#F3ECE0] px-6 py-10 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3">
          {DINING_PHOTOS.map((photo) => (
            <div key={photo.src} className="aspect-[4/3] overflow-hidden bg-[#1C261F]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Searchable / Tabbed Printed-Menu Style */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {(["All", ...MENU_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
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

            <label className="relative flex items-center md:w-72">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#53493E]/70" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="min-h-[44px] w-full border border-[#704E2A]/28 bg-[#F3ECE0] py-2.5 pl-10 pr-4 text-base text-[#1C261F] outline-none focus:border-[#9E3B2B] sm:text-xs"
              />
            </label>
          </div>

          {/* Printed Linen Menu Ledger */}
          <div className="border border-[#704E2A]/25 bg-[#F3ECE0] p-6 shadow-[0_24px_55px_-28px_rgba(28,38,31,0.22)] md:p-10">
            <div className="grid grid-cols-1 gap-x-12 gap-y-7 md:grid-cols-2">
              {filteredItems.map((item) => (
                <div key={item.id} className="border-b border-[#704E2A]/15 pb-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-2xl leading-snug text-[#1C261F]">
                      {item.name}
                    </span>
                    <span className="mb-1 flex-1 border-b border-dotted border-[#704E2A]/35" />
                    <span className="shrink-0 font-serif text-xl text-[#9E3B2B] tabular-nums">
                      ₹{item.price}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#53493E]/80">
                      {item.category}
                    </span>
                    {item.signature && (
                      <span className="inline-flex items-center gap-1 border border-[#9C6B21]/40 bg-[#9C6B21]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9E3B2B]">
                        <Sparkles className="h-2.5 w-2.5" /> Chef&apos;s Choice
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#53493E]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <p className="py-12 text-center text-sm text-[#53493E]">
                No dishes matched &ldquo;{query}&rdquo;. Try another search term.
              </p>
            )}
          </div>

          {/* Group Dinner / Table Reservation CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[#C9963B]/45 bg-[#1C261F] p-8 text-[#FAF6EF] md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E7C658]">
                Direct Reservations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#FAF6EF]">
                Reserve a Table or Group Dinner
              </h2>
              <p className="mt-1.5 max-w-xl text-xs font-light text-[#E8DFD0]/85">
                Families, tour groups, and wedding parties can pre-book fresh pure-veg meals or lawn dining directly with our kitchen desk.
              </p>
            </div>
            <a
              href={tableWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 bg-[#C9963B] px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C261F] transition-colors hover:bg-[#E7C658]"
            >
              <MessageCircle className="h-4 w-4" />
              Book Dinner on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
