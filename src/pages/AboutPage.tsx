import { useState } from "react";
import { ChevronDown, HeartHandshake, Trees, Sparkles, Award } from "lucide-react";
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

      {/* Story Split */}
      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl shadow-xl shadow-[#1F2A24]/12 aspect-[4/3]">
            <img
              src="/media/resort/cottages-terracotta-stairs.webp"
              alt="Red-and-cream cottages with terracotta baluster stairs at Shree Krishna Jungle Resort, Khajuraho"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
              Architecture &amp; Spirit
            </span>
            <h2 className="mt-3 text-4xl font-light md:text-5xl text-ocean">
              Red-and-Cream Heritage, <span className="italic">Lantern-Lit at Dusk</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#3E463F] md:text-base font-light">
              Minutes from the historic temples of Khajuraho, our resort was designed so
              travelers and wedding families never feel hurried. Wide verandas, warm earthy
              tones, and checkered stone pathways invite slow walks under the trees from dawn
              until twilight.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#3E463F] md:text-base font-light">
              Whether you arrive for a quiet two-night retreat, a Panna tiger safari escape,
              or a full-resort destination wedding buyout, our team prepares every corner
              with personal care and authentic regional hospitality.
            </p>
          </div>
        </div>
      </section>

      {/* Service Standards */}
      <section className="section-spacing bg-[#DDD1BC] border-y border-[#704E2A]/20 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl mb-12">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
              Team &amp; Standards
            </span>
            <h2 className="mt-3 text-4xl font-light text-ocean">
              Care in Every Detail
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {standards.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-[#704E2A]/20 bg-sand p-6"
              >
                <s.icon className="h-6 w-6 text-amber-gold" />
                <h3 className="mt-4 font-serif text-2xl text-ocean">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C554C]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable Cancellation Policy */}
      <section className="section-spacing bg-sand px-6 md:px-10" id="cancellation-policy">
        <div className="mx-auto max-w-4xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
            Guest Information
          </span>
          <h2 className="mt-3 text-4xl font-light text-ocean">
            {RESORT.cancellationPolicyMeta.title}
          </h2>
          <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-[#5C554C]">
            Last Updated: {RESORT.cancellationPolicyMeta.lastUpdated}
          </p>
          <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-[#3E463F]">
            {RESORT.cancellationPolicyMeta.intro}
          </p>
          <p className="mt-8 mb-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta">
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
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-2xl text-ocean">{item.window}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-terracotta transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#3E463F]">
                      {item.detail}
                    </p>
                  )}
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
