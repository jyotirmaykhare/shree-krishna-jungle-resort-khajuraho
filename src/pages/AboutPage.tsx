import { useState } from "react";
import { Award, ChevronDown, HeartHandshake, Sparkles, Trees } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import { RESORT } from "../data/resort";

const standards = [
  {
    icon: Trees,
    title: "Jungle Courtyard Setting",
    text: "Tucked beneath mature canopy trees near Sevagram, giving guests quiet mornings and starry dusk evenings.",
  },
  {
    icon: HeartHandshake,
    title: "Family-Run Hospitality",
    text: "Warm, personal service directly from our hosts — from temple trip guidance to late-evening kulhad chai.",
  },
  {
    icon: Sparkles,
    title: "Event-Ready Architecture",
    text: "Red-and-cream heritage balconies frame the celebration lawn, turning every wedding and dinner into a memorable portrait.",
  },
  {
    icon: Award,
    title: "Transparent Direct Booking",
    text: "No middlemen, hidden fees, or forced online checkout — confirm directly via phone or WhatsApp with our front desk.",
  },
];

const AT_A_GLANCE = [
  { value: "24", label: "Rooms & Cottages", sub: "Duplex rooms & suites" },
  { value: "450", label: "Wedding Lawn", sub: "Open-air guest capacity" },
  { value: "12 / 11", label: "Check-in / Out", sub: "12:00 PM / 11:00 AM" },
  { value: "Free", label: "On-Site Parking", sub: "Cars & wedding buses" },
];

export default function AboutPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <SEO
        title="About Us"
        description="Discover the story, heritage red-and-cream jungle architecture, hospitality standards, and policies of Shree Krishna Jungle Resort in Khajuraho."
        path="/about"
      />

      <PageHero
        eyebrow="Our Story"
        title="Rooted in Khajuraho's Quiet Grace"
        subtitle="Built around a sunlit lawn and framed by red-and-cream heritage balconies, Shree Krishna Jungle Resort blends Bundelkhandi warmth with timeless celebration spaces."
        image="/media/resort/resort-facade-sunny.webp"
      />

      {/* At a Glance Fact Strip */}
      <section className="border-b border-[#704E2A]/20 bg-[#F3ECE0] px-6 py-10 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#704E2A]/18 md:grid-cols-4 md:divide-x md:divide-y-0">
          {AT_A_GLANCE.map((fact) => (
            <div key={fact.label} className="px-4 py-4 text-center md:py-1">
              <p className="font-serif text-3xl font-light text-[#9E3B2B] tabular-nums md:text-4xl">
                {fact.value}
              </p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1C261F]">
                {fact.label}
              </p>
              <p className="mt-0.5 text-[11px] font-light text-[#53493E]">{fact.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Split */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="aspect-[4/3] overflow-hidden bg-[#1C261F] shadow-[0_24px_55px_-28px_rgba(28,38,31,0.35)]">
            <img
              src="/media/resort/cottages-terracotta-stairs.webp"
              alt="Red-and-cream cottages with terracotta baluster stairs at Shree Krishna Jungle Resort, Khajuraho"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
              Architecture &amp; Spirit
            </span>
            <h2 className="mt-3 text-4xl font-light text-[#1C261F] md:text-5xl">
              Red-and-Cream Heritage, <span className="italic">Lantern-Lit at Dusk</span>
            </h2>
            <p className="mt-5 text-sm font-light leading-relaxed text-[#53493E] md:text-base">
              Minutes from the historic temples of Khajuraho, our resort was designed so
              travelers and wedding families never feel hurried. Wide verandas, warm earthy
              tones, and checkered stone pathways invite slow walks under the trees from dawn
              until twilight.
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#53493E] md:text-base">
              Whether you arrive for a quiet two-night retreat, a Panna tiger safari escape,
              or a full-resort destination wedding buyout, our team prepares every corner
              with personal care and authentic regional hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* Service Standards */}
      <section className="section-spacing border-y border-[#704E2A]/20 bg-[#DDD1BC] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
              Team &amp; Standards
            </span>
            <h2 className="mt-3 text-4xl font-light text-[#1C261F]">
              Care in Every Detail
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map((s) => (
              <div
                key={s.title}
                className="border border-[#704E2A]/22 bg-[#F3ECE0] p-6"
              >
                <s.icon className="h-6 w-6 text-[#9C6B21]" />
                <h3 className="mt-4 font-serif text-2xl text-[#1C261F]">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#53493E]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable Cancellation Policy (DOM-accessible for crawlers) */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10 scroll-mt-20" id="cancellation-policy">
        <div className="mx-auto max-w-4xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
            Guest Information
          </span>
          <h2 className="mt-3 text-4xl font-light text-[#1C261F]">
            {RESORT.cancellationPolicyMeta.title}
          </h2>
          <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#53493E]">
            Last Updated: {RESORT.cancellationPolicyMeta.lastUpdated}
          </p>
          <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#53493E]">
            {RESORT.cancellationPolicyMeta.intro}
          </p>
          <p className="mb-3 mt-8 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
            {RESORT.cancellationPolicyMeta.rulesHeading}
          </p>

          <div className="divide-y divide-[#704E2A]/20 border-y border-[#704E2A]/25">
            {RESORT.cancellationPolicy.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.window} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`policy-panel-${idx}`}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-2xl text-[#1C261F]">{item.window}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9E3B2B] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    id={`policy-panel-${idx}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm font-light leading-relaxed text-[#53493E]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
