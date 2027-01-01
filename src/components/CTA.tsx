import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/916232781184?text=Hello%20Shree%20Krishna%20Jungle%20Resort%2C%20I%27d%20like%20to%20check%20dates%20for%20a%20wedding%20or%20private%20event.";

export default function CTA() {
  return (
    <section className="relative flex min-h-[58vh] w-full items-center justify-center overflow-hidden bg-[#1C261F] py-24 px-6 border-t border-[#704E2A]/25">
      {/* Background Photo */}
      <div className="absolute inset-0">
        <img
          src="/media/resort/walkway-lit-trees.webp"
          alt="Lit curved garden pathway beneath the trees at Shree Krishna Jungle Resort"
          loading="lazy"
          className="h-full w-full object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C261F]/92 via-[#1C261F]/68 to-[#1C261F]/80"
        />
      </div>

      {/* Sharp Architectural Editorial Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-3xl border border-[#C9963B]/45 bg-[#1C261F]/82 px-7 py-12 md:px-14 md:py-14 text-center backdrop-blur-md shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)]"
      >
        {/* Subtle inset frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#E7C658]/18"
        />

        <div className="relative z-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#E7C658]">
            Reserve Your Dates
          </p>
          <h2
            className="mt-4 font-serif text-4xl font-light leading-tight sm:text-5xl md:text-6xl"
            style={{ color: "#FAF6EF" }}
          >
            Your Celebration{" "}
            <span className="italic" style={{ color: "#E7C658" }}>
              Awaits
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[#E8DFD0]/90 md:text-base">
            Share your preferred dates and guest count — our team will help plan
            your wedding, reception, or private gathering in Khajuraho.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C9963B] px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1C261F] transition-colors duration-200 hover:bg-[#E7C658]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Concierge
            </a>
            <a
              href="tel:+916232781184"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 border border-[#FAF6EF]/45 bg-[#FAF6EF]/10 px-9 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors duration-200 hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              <Phone className="h-4 w-4" />
              Call +91 62327 81184
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
