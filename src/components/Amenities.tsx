import { motion } from "motion/react";

const amenities = [
  {
    id: "I",
    title: "Grand Weddings & Receptions",
    description:
      "Open-air celebration lawn, floral arches, and warm twilight lighting beneath the red-and-cream balconies — ready for pheras, sangeet, and receptions.",
  },
  {
    id: "II",
    title: "Private Parties & Gatherings",
    description:
      "Curated evenings for anniversaries, engagements, milestone birthdays, and intimate group dinners framed by brass lanterns and garden serenity.",
  },
  {
    id: "III",
    title: "Tranquil Heritage Stays",
    description:
      "Air-conditioned rooms, family suites, and garden cottages minutes from the historic temples of Khajuraho with direct WhatsApp concierge booking.",
  },
];

export default function Amenities() {
  return (
    <section className="section-spacing bg-[#E8DFD0] text-[#1C261F]" id="amenities">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mb-14 text-center">
          <p className="ornament-rule text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
            <span>Curated Moments</span>
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
            The Resort <span className="italic text-[#9E3B2B]">Experience</span>
          </h2>
        </div>

        <div className="divide-y divide-[#704E2A]/20 border-y border-[#704E2A]/20">
          {amenities.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group flex flex-col py-10 md:flex-row md:items-baseline md:py-12 transition-colors duration-200 hover:bg-[#DDD1BC]/45 px-4 -mx-4"
            >
              <span className="mb-2 font-serif text-2xl italic text-[#9C6B21] md:mb-0 md:w-24 shrink-0">
                {item.id}.
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-3xl font-light text-[#1C261F] transition-all duration-300 group-hover:italic group-hover:text-[#9E3B2B]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm font-light leading-[1.8] text-[#53493E]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
