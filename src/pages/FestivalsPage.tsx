import { useEffect, useState } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { FESTIVALS, FestivalEvent } from "../data/festivals";
import { buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";

export default function FestivalsPage() {
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestCount, setGuestCount] = useState(2);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const sendWhatsApp = () => {
    if (!selected) return;
    const msg = [
      `Hello Shree Krishna Jungle Resort, I'd like to reserve via inquiry for: ${selected.title}.`,
      guestName.trim() ? `Name: ${guestName.trim()}` : "",
      guestPhone.trim() ? `Phone: ${guestPhone.trim()}` : "",
      `Guests: ${guestCount}`,
      `Package: ${selected.priceLabel}`,
    ]
      .filter(Boolean)
      .join("\n");
    void submitPublicEnquiry({
      enquiry_type: "festival",
      name: guestName.trim(),
      phone: guestPhone.trim(),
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

      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          {FESTIVALS.map((ev) => (
            <article
              key={ev.id}
              className="group flex flex-col overflow-hidden border border-[#704E2A]/22 bg-[#F3ECE0]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#1C261F]">
                <img
                  src={ev.image}
                  alt={ev.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
                  {ev.season}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-light text-[#1C261F]">{ev.title}</h2>
                <p className="mt-1 font-serif text-lg text-[#9C6B21]">{ev.priceLabel}</p>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#53493E]">
                  {ev.description}
                </p>

                <ul className="mt-5 flex-1 space-y-1.5 border-t border-[#704E2A]/18 pt-4 text-xs text-[#1C261F]/85">
                  {ev.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-2">
                      <Check className="h-3 w-3 shrink-0 text-[#9C6B21]" /> {inc}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelected(ev)}
                  className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#1C261F] px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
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
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1C261F]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-md border border-[#C9963B]/45 bg-[#F3ECE0] p-7 text-[#1C261F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#704E2A]/18 pb-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
                  Seasonal Inquiry
                </span>
                <h3 className="mt-1 font-serif text-3xl text-[#1C261F]">{selected.title}</h3>
                <p className="text-xs text-[#53493E]">
                  {selected.season} · {selected.priceLabel}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="border border-[#704E2A]/25 p-1.5 text-[#53493E] hover:border-[#1C261F] hover:text-[#1C261F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5">
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Your Name
                </span>
                <input
                  type="text"
                  placeholder="Full name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Phone / WhatsApp Number
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  placeholder="+91"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Number of Guests
                </span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  inputMode="numeric"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={sendWhatsApp}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#1C261F] px-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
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
