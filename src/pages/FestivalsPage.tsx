import { useState } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { FESTIVALS, FestivalEvent } from "../data/festivals";
import { buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";

export default function FestivalsPage() {
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState(2);

  const sendWhatsApp = () => {
    if (!selected) return;
    const msg = [
      `Hello Shree Krishna Jungle Resort, I'd like to reserve via inquiry for: ${selected.title}.`,
      guestName ? `Name: ${guestName}` : "",
      `Guests: ${guestCount}`,
      `Package: ${selected.priceLabel}`,
    ]
      .filter(Boolean)
      .join("\n");
    void submitPublicEnquiry({
      enquiry_type: "festival",
      name: guestName,
      guest_estimate: guestCount,
      message: msg,
    });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setSelected(null);
  };

  return (
    <>
      <SEO
        title="Seasonal Stays & Dinners"
        description="Simple seasonal gatherings for New Year's Eve, Diwali, Holi, and private garden dinners at Shree Krishna Jungle Resort, Khajuraho."
        path="/festivals"
      />

      <PageHero
        eyebrow="Seasonal Gatherings"
        title="Festivals & Garden Dinners"
        subtitle="Simple, warm celebrations with family dining on the lawn for Diwali, Holi, New Year's Eve, and quiet outdoor dinners."
        image="/media/resort/pathway-lights-dusk.webp"
      />

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FESTIVALS.map((ev) => (
            <article
              key={ev.id}
              className="overflow-hidden rounded-xl border border-[#704E2A]/20 bg-[#DDD1BC] shadow-sm flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1F2A24]">
                <img
                  src={ev.image}
                  alt={ev.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  <span>{ev.season}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl text-ocean">{ev.title}</h2>
                <p className="mt-1 font-serif text-lg text-terracotta">{ev.priceLabel}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#3E463F]">{ev.description}</p>

                <ul className="mt-4 space-y-1.5 text-xs text-[#3E463F] flex-1">
                  {ev.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-2">
                      <Check className="h-3 w-3 text-amber-gold shrink-0" /> {inc}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelected(ev)}
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ocean px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-sand hover:bg-[#C45B3E] hover:text-[#FAF6EF] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Reserve via Inquiry / WhatsApp
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inquiry Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1A241E]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-amber-gold/30 bg-sand p-7 text-ocean shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta">
                  Festival Inquiry
                </span>
                <h3 className="mt-1 font-serif text-3xl text-ocean">{selected.title}</h3>
                <p className="text-xs text-[#5C554C]">{selected.season} · {selected.priceLabel}</p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="rounded-full p-1 text-[#5C554C] hover:bg-[#1F2A24]/[0.08]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-lg border border-[#704E2A]/28 bg-[#DDD1BC] px-4 py-2.5 text-sm outline-none focus:border-amber-gold"
              />
              <label className="block">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">
                  Number of Guests
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={guestCount}
                  onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#DDD1BC] px-4 py-2.5 text-sm outline-none focus:border-amber-gold"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={sendWhatsApp}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-amber-gold px-6 text-xs font-semibold uppercase tracking-[0.18em] text-bluehour hover:bg-amber-hover transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Continue to WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
}
