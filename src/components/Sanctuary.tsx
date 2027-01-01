import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const stays = [
  {
    num: "I",
    title: "Cottage Duplex Non-Standard Room",
    price: "₹2,000",
    subtitle: "Sleeps 2 · Heritage Courtyard Access",
    image: "/media/resort/balcony-seating-view.webp",
    message:
      "Hello Shree Krishna Jungle Resort, I'd like to inquire about the Cottage Duplex Non-Standard Room (₹2,000 per night).",
  },
  {
    num: "II",
    title: "Cottage Duplex Room",
    price: "₹2,500",
    subtitle: "Sleeps 2 · Standard King Duplex",
    image: "/media/resort/room-deluxe-gold.jpg",
    message:
      "Hello Shree Krishna Jungle Resort, I'd like to inquire about the Cottage Duplex Room (₹2,500 per night).",
  },
  {
    num: "III",
    title: "Cottage Duplex Non-Standard Suite Room",
    price: "₹5,500",
    subtitle: "Sleeps 3 · Spacious Lounge Suite",
    image: "/media/resort/suite-seating-lounge.jpg",
    message:
      "Hello Shree Krishna Jungle Resort, I'd like to inquire about the Cottage Duplex Non-Standard Suite Room (₹5,500 per night).",
  },
  {
    num: "IV",
    title: "Cottage Duplex Suite Room",
    price: "₹6,000",
    subtitle: "Sleeps 4 · Signature Canopy Suite",
    image: "/media/resort/room-cottage-canopy.jpg",
    message:
      "Hello Shree Krishna Jungle Resort, I'd like to inquire about the Cottage Duplex Suite Room (₹6,000 per night).",
  },
];

export default function Sanctuary() {
  return (
    <section
      className="section-spacing bg-[#F3ECE0] text-[#1C261F] border-y border-[#704E2A]/18"
      id="sanctuary"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-[#704E2A]/20 pb-8">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
              The Sanctuary
            </span>
            <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
              Cottage Duplex <span className="italic text-[#9E3B2B]">Rooms &amp; Suites</span>
            </h2>
          </div>
          <Link
            to="/rooms"
            className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] hover:text-[#9E3B2B] transition-colors"
          >
            Compare All Rooms &amp; Meal Plans
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 md:gap-7">
          {stays.map((stay, i) => (
            <motion.article
              key={stay.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group flex flex-col"
            >
              {/* Sharp architectural photo frame — no bubbly card border */}
              <div className="relative aspect-[4/5] sm:aspect-[4/3] overflow-hidden bg-[#1C261F]">
                <img
                  src={stay.image}
                  alt={stay.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 gpu-layer"
                />
                <span className="absolute left-4 top-4 bg-[#F3ECE0]/92 px-2.5 py-1 font-serif text-xs tracking-widest text-[#1C261F]">
                  {stay.num}
                </span>
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#704E2A]/18 pb-3">
                  <h3 className="font-serif text-2xl font-normal text-[#1C261F]">
                    {stay.title}
                  </h3>
                  <span className="font-serif text-xl text-[#9E3B2B] tabular-nums shrink-0">
                    {stay.price}
                    <span className="font-sans text-[10px] font-light text-[#53493E]">
                      {" "}/ night
                    </span>
                  </span>
                </div>

                <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#53493E]">
                  {stay.subtitle}
                </p>

                <a
                  href={`https://wa.me/916232781184?text=${encodeURIComponent(stay.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn mt-5 inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B] border-b border-[#9E3B2B]/50 pb-1 transition-colors hover:border-[#1C261F] hover:text-[#1C261F]"
                >
                  Check Availability
                  <ArrowRight className="h-3 w-3 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
