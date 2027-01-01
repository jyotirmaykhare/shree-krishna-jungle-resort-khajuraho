import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  "Destination weddings & pheras",
  "Sangeet, mehendi & haldi lawns",
  "Grand evening receptions",
  "Anniversaries & family feasts",
  "Corporate retreats & offsites",
  "Full-courtyard private buyouts",
];

export default function Experience() {
  return (
    <section
      className="section-spacing bg-[#E8DFD0] text-[#1C261F] overflow-hidden"
      id="experience"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 md:px-10">
        {/* Sharp Architectural Photo Frame with Offset Mat Line */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-7"
        >
          <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#1C261F] shadow-[0_30px_65px_-28px_rgba(45,32,18,0.42)] gpu-layer">
            <img
              src="/media/resort/resort-facade-sunny.webp"
              alt="Signature red-and-cream heritage balconies overlooking the lush green celebration lawn at Shree Krishna Jungle Resort"
              loading="lazy"
              className="h-full w-full object-cover scale-[1.03] transition-transform duration-1000 ease-out group-hover:scale-100 gpu-layer"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 dusk-vignette" />
          </div>
          {/* Offset editorial bronze frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3.5 -right-3.5 -z-10 hidden h-full w-full border border-[#9C6B21]/45 md:block"
          />
          <p className="mt-4 text-[10px] uppercase tracking-[0.26em] text-[#53493E]">
            Fig. 01 — The sunlit red-and-cream courtyard balconies overlooking the celebration lawn
          </p>
        </motion.div>

        {/* Refined Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
            Weddings &amp; Celebrations
          </span>
          <h2 className="mt-4 font-serif text-4xl font-light leading-[1.06] md:text-5xl text-[#1C261F]">
            Gather Beneath{" "}
            <span className="italic text-[#9E3B2B]">Lantern-Lit Trees</span>
          </h2>
          <p className="mt-6 text-sm leading-[1.85] text-[#53493E] md:text-[15px] font-light">
            When evening settles over Khajuraho, warm string lights trace our
            red-and-cream balconies and brass lanterns lead your guests along
            the curved walkway onto the celebration lawn. With every room
            facing the garden, your wedding feels intimate, unhurried, and
            entirely your own.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-y-2.5 border-t border-[#704E2A]/20 pt-6 sm:grid-cols-2 sm:gap-x-6">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[13px] text-[#1C261F]/85"
              >
                <span className="text-[8px] text-[#9E3B2B]">◆</span>
                {item}
              </li>
            ))}
          </ul>

          <Link
            to="/weddings-events"
            className="group mt-9 inline-flex items-center gap-3 border-b border-[#9E3B2B] pb-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E3B2B] transition-colors hover:border-[#1C261F] hover:text-[#1C261F]"
          >
            View Venues &amp; Proposals
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
