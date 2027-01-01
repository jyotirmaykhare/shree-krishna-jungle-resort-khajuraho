import { motion } from "motion/react";

export default function Testimonials() {
  return (
    <section className="section-spacing bg-[#DDD1BC] border-t border-[#704E2A]/20 text-[#1C261F] text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="mx-auto max-w-3xl"
      >
        <p className="ornament-rule text-[10px] font-semibold uppercase tracking-[0.36em] text-[#9C6B21] mb-8">
          <span>A Note From Our Courtyard</span>
        </p>
        <p className="font-serif text-2xl sm:text-3xl md:text-[2.6rem] italic font-light leading-[1.38] text-[#1C261F]">
          &ldquo;Warm lantern light across the courtyard, quiet mornings under
          the trees, and every guest staying together in one place — it felt
          like our own private palace in Khajuraho.&rdquo;
        </p>
        <div className="mt-10 flex flex-col items-center">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.38em] text-[#9E3B2B]">
            Destination Wedding Host
          </span>
          <span className="mt-2 text-[10px] uppercase tracking-[0.32em] text-[#53493E]">
            Shree Krishna Jungle Resort · Khajuraho
          </span>
        </div>
      </motion.div>
    </section>
  );
}
