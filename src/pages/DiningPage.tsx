import { useMemo, useState } from "react";
import { Clock, Search, Sparkles } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { DINING_INFO, MENU_CATEGORIES, MENU_ITEMS, MenuCategory } from "../data/dining";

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

  return (
    <>
      <SEO
        title="Restaurant & Menu"
        description="Explore The Courtyard Kitchen at Shree Krishna Jungle Resort, Khajuraho — pure vegetarian Indian dining, Bundelkhandi Specials, and refreshing beverages."
        path="/dining"
      />

      <PageHero
        eyebrow="Dining"
        title={DINING_INFO.name}
        subtitle={DINING_INFO.subtitle}
        image="/media/resort/dining-hall-warm.jpg"
      />

      {/* Timings Bar */}
      <section className="bg-[#DDD1BC] border-b border-[#704E2A]/20 px-6 py-8 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
          {DINING_INFO.timings.map((t) => (
            <div key={t.service} className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-amber-gold shrink-0" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-ocean">
                  {t.service}
                </p>
                <p className="mt-0.5 text-xs text-[#5C554C]">{t.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable / Tabbed Menu */}
      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between mb-10">
            <div className="flex flex-wrap gap-2">
              {(["All", ...MENU_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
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

            <label className="relative flex items-center md:w-64">
              <Search className="absolute left-3.5 h-4 w-4 text-[#5C554C]/60" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="min-h-[44px] w-full rounded-full border border-[#704E2A]/28 bg-[#DDD1BC] py-2.5 pl-10 pr-4 text-base sm:text-xs text-ocean outline-none focus:border-amber-gold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-2xl text-ocean">{item.name}</h3>
                    {item.signature && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-gold/20 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-terracotta">
                        <Sparkles className="h-2.5 w-2.5" /> Chef&apos;s Choice
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#5C554C]/70">
                    {item.category}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#3E463F]">
                    {item.description}
                  </p>
                </div>
                <span className="font-serif text-xl text-terracotta shrink-0">
                  ₹{item.price}
                </span>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="py-12 text-center text-sm text-[#5C554C]">
              No dishes matched &ldquo;{query}&rdquo;. Try another search term.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
