import { motion } from "motion/react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image = "/media/resort-wide-bluehour.webp",
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[42svh] items-end overflow-hidden border-b border-[#9C6B21]/30 bg-[#1C261F] pt-28 pb-14 px-6 md:px-10">
      <motion.img
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        src={image}
        alt={title}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1C261F]/95 via-[#1C261F]/55 to-[#1C261F]/75"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl text-sand">
        <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-amber-gold">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-sand/80 md:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
