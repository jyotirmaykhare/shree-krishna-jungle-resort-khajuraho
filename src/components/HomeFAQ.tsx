import { useState } from "react";
import { ChevronDown, MapPin, Utensils, BedDouble, Sparkles } from "lucide-react";
import { RESORT_FAQS } from "../data/faq";
import { JsonLd, buildFaqSchema } from "./StructuredData";

const HIGHLIGHTS = [
  {
    icon: MapPin,
    label: "Location & Access",
    detail: "2.5 km to Western Group of Temples · 5 km to Airport · 25 km to Panna Tiger Reserve",
  },
  {
    icon: BedDouble,
    label: "Cottage Duplex Stays",
    detail: "4 tiers from ₹2,000 to ₹6,000 / night with AC, Wi-Fi & terracotta balcony seating",
  },
  {
    icon: Utensils,
    label: "Pure Vegetarian Kitchen",
    detail: "The Courtyard Kitchen serving Bundelkhandi specials, North Indian meals & masala chai",
  },
  {
    icon: Sparkles,
    label: "Weddings & Events",
    detail: "Garden lawn up to 450 guests, courtyard up to 180, indoor hall up to 150 guests",
  },
];

export default function HomeFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section-spacing bg-[#E8DFD0] text-[#1C261F] border-t border-[#704E2A]/18 px-6 md:px-10"
    >
      <JsonLd id="skjr-faq-jsonld" schema={buildFaqSchema(RESORT_FAQS)} />

      <div className="mx-auto max-w-6xl">
        {/* Entity-Rich Summary for Travelers & Search Engines */}
        <div className="mb-14 grid grid-cols-1 gap-8 border-b border-[#704E2A]/20 pb-12 lg:grid-cols-[1.1fr_1.4fr] lg:items-center">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
              Plan Your Stay
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
              About <span className="italic text-[#9E3B2B]">Shree Krishna</span>
            </h2>
            <p className="mt-4 text-sm font-light leading-[1.85] text-[#53493E]">
              <strong>Shree Krishna Jungle Resort</strong> is a peaceful heritage jungle resort
              located on By Pass Road, Sevagram, Khajuraho, Madhya Pradesh. Combining red-and-cream
              cottage duplex architecture with landscaped garden lawns, pure vegetarian dining, and
              direct temple-and-safari access, the resort welcomes families, heritage travelers,
              and destination wedding guests year-round.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="border border-[#704E2A]/18 bg-[#F3ECE0] p-5"
                >
                  <Icon className="h-4 w-4 text-[#9E3B2B]" />
                  <h3 className="mt-3 font-serif text-xl text-[#1C261F]">{item.label}</h3>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[#53493E]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visible FAQ Accordion matching FAQPage JSON-LD */}
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
              Traveler Questions
            </span>
            <h3 className="mt-2 font-serif text-3xl font-light md:text-4xl text-[#1C261F]">
              Frequently Asked <span className="italic text-[#9E3B2B]">Questions</span>
            </h3>
          </div>

          <div className="divide-y divide-[#704E2A]/20 border-y border-[#704E2A]/25">
            {RESORT_FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl md:text-2xl text-[#1C261F]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9E3B2B] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {/* Kept in DOM even when collapsed so search & AI crawlers index every answer */}
                  <div
                    id={`faq-panel-${idx}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl text-sm font-light leading-relaxed text-[#53493E]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
