import { ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const VIDEO_SRC = "/media/resort-highlight.mp4";
const POSTER_SRC = "/media/resort-wide-bluehour.webp";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userInteractedRef = useRef(false);
  const hasAutoScrolledRef = useRef(false);

  const scrollToNextSection = () => {
    const hero = sectionRef.current;
    if (!hero) return;
    const nextTop = hero.getBoundingClientRect().bottom + window.scrollY;
    window.scrollTo({ top: nextTop, behavior: "smooth" });
  };

  useEffect(() => {
    const markInteracted = () => {
      userInteractedRef.current = true;
    };

    window.addEventListener("wheel", markInteracted, { passive: true, once: true });
    window.addEventListener("touchstart", markInteracted, { passive: true, once: true });
    window.addEventListener("keydown", markInteracted, { once: true });

    return () => {
      window.removeEventListener("wheel", markInteracted);
      window.removeEventListener("touchstart", markInteracted);
      window.removeEventListener("keydown", markInteracted);
    };
  }, []);

  const handleFirstLoopComplete = () => {
    const video = videoRef.current;
    if (video) {
      // Keep looping smoothly in the background if the visitor scrolls back up
      video.loop = true;
      video.play().catch(() => {
        // Autoplay restriction fallback — ignore silently
      });
    }

    const modalOpen = document.body.style.overflow === "hidden";
    if (
      !modalOpen &&
      !hasAutoScrolledRef.current &&
      !userInteractedRef.current &&
      window.scrollY < 80
    ) {
      hasAutoScrolledRef.current = true;
      scrollToNextSection();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative aspect-[4/3] min-h-[300px] sm:aspect-auto sm:h-[72svh] md:h-[100svh] md:min-h-[600px] w-full overflow-hidden bg-[#1A241E]"
    >
      {/* Plays one full seamless loop before gently auto-scrolling, then loops continuously */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleFirstLoopComplete}
        className="h-full w-full object-cover"
      />

      {/* Manual Scroll Cue */}
      <button
        type="button"
        onClick={() => {
          userInteractedRef.current = true;
          hasAutoScrolledRef.current = true;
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
