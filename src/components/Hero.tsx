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

  const scrollToInquiry = () => {
    const target = document.getElementById("inquiry-bar");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    scrollToNextSection();
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative aspect-[4/3] min-h-[380px] sm:aspect-auto sm:h-[78svh] md:h-[100svh] md:min-h-[600px] w-full overflow-hidden bg-[#1C261F]"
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

      {/* Restrained Bottom Scrim + Above-the-Fold Value Proposition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#1C261F]/90 via-[#1C261F]/42 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-7 sm:px-8 sm:pb-12 md:px-10 md:pb-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between lg:pr-36">
          <div className="max-w-2xl text-[#FAF6EF]">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#E7C658] sm:tracking-[0.34em]">
              <span className="sm:hidden">Khajuraho · Madhya Pradesh</span>
              <span className="hidden sm:inline">Khajuraho · Near Panna National Park</span>
            </p>
            <p className="mt-1.5 font-serif text-2xl font-light leading-tight tracking-tight text-[#FAF6EF] sm:text-4xl md:text-5xl">
              Shree Krishna Jungle Resort
            </p>
            <p className="mt-1.5 hidden text-sm font-light text-[#E8DFD0]/90 sm:block">
              Heritage cottage duplex stays, pure-veg Bundelkhandi dining &amp; open-air wedding lawns.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                userInteractedRef.current = true;
                hasAutoScrolledRef.current = true;
                scrollToInquiry();
              }}
              className="inline-flex min-h-[44px] items-center justify-center bg-[#C9963B] px-6 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] transition-colors hover:bg-[#E7C658]"
            >
              Check Dates
            </button>
            <button
              type="button"
              onClick={() => {
                userInteractedRef.current = true;
                hasAutoScrolledRef.current = true;
                scrollToNextSection();
              }}
              aria-label="Scroll down to explore resort"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#FAF6EF]/45 bg-[#1C261F]/45 px-4 text-[10px] font-medium uppercase tracking-[0.24em] text-[#FAF6EF] backdrop-blur-sm transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              <span className="hidden sm:inline">Scroll</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#E7C658]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
