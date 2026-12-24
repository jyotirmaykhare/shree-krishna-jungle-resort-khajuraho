import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const VIDEO_SRC = "/media/resort-highlight.mp4";
const POSTER_SRC = "/media/resort-wide-bluehour.jpg";
const AUTO_SCROLL_DELAY_MS = 4200; // Clean 4.2s preview, then gently glides to the next section

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);

  const scrollToNextSection = () => {
    const hero = sectionRef.current;
    if (!hero) return;
    const nextTop = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({ top: nextTop, behavior: "smooth" });
  };

  useEffect(() => {
    const clearAuto = () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    // Only cancel on intentional user interaction
    window.addEventListener("wheel", clearAuto, { passive: true, once: true });
    window.addEventListener("touchstart", clearAuto, { passive: true, once: true });
    window.addEventListener("keydown", clearAuto, { once: true });

    timerRef.current = window.setTimeout(() => {
      if (window.scrollY < 80) {
        scrollToNextSection();
      }
    }, AUTO_SCROLL_DELAY_MS);

    return () => {
      clearAuto();
      window.removeEventListener("wheel", clearAuto);
      window.removeEventListener("touchstart", clearAuto);
      window.removeEventListener("keydown", clearAuto);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative aspect-[4/3] min-h-[300px] sm:aspect-auto sm:h-[72svh] md:h-[100svh] md:min-h-[600px] w-full overflow-hidden bg-[#1A241E]"
    >
      {/* Hardware-accelerated seamless boomerang H.264 MP4 — zero JS lag, zero stutter, zero cuts */}
      <video
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover"
      />

      {/* Subtle Auto-Scroll Cue */}
      <button
        type="button"
        onClick={() => {
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          scrollToNextSection();
        }}
        aria-label="Scroll down to explore resort"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 rounded-full border border-[#FAF6EF]/40 bg-[#141D17]/50 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#FAF6EF] backdrop-blur-sm transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
      >
        <span>Scroll</span>
        <ChevronDown className="h-3.5 w-3.5 text-[#E7C658] animate-bounce" />
      </button>
    </section>
  );
}
