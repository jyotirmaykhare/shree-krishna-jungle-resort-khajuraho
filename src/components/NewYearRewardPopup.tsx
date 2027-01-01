import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  NEW_YEAR_OFFER,
  formatOfferCountdown,
  getOfferTimeRemaining,
  isNewYearOfferActive,
} from "../data/newYearOffer";

const COUPON_CODE = NEW_YEAR_OFFER.code;

// Resets on every fresh page load / refresh, stays dismissed while browsing routes in-app
let hasDismissedOnLoad = false;

const GOLD_SHIMMER_PARTICLES = [
  { id: 1, x: -96, y: -44, size: 3.5, delay: 0.02 },
  { id: 2, x: -62, y: -68, size: 4, delay: 0.06 },
  { id: 3, x: -24, y: -74, size: 3, delay: 0.0 },
  { id: 4, x: 26, y: -72, size: 4, delay: 0.04 },
  { id: 5, x: 64, y: -62, size: 3, delay: 0.07 },
  { id: 6, x: 98, y: -40, size: 3.5, delay: 0.03 },
  { id: 7, x: -82, y: -12, size: 2.5, delay: 0.08 },
  { id: 8, x: 84, y: -14, size: 2.5, delay: 0.05 },
];

export default function NewYearRewardPopup() {
  // Auto-open immediately as a first-screen invitation on "/" on every fresh website load
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (window.location.pathname !== "/" || !isNewYearOfferActive()) return false;
    return !hasDismissedOnLoad;
  });
  const [step, setStep] = useState<1 | 2>(1);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(() => getOfferTimeRemaining());
  const navigate = useNavigate();

  // Lock background scroll while the opening invitation is displayed
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isNewYearOfferActive()) return;
    const id = window.setInterval(() => {
      const next = getOfferTimeRemaining();
      setCountdown(next);
      if (next.expired) setIsOpen(false);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onOpenManual = () => {
      if (!isNewYearOfferActive()) return;
      setIsOpen(true);
    };
    window.addEventListener(NEW_YEAR_OFFER.openEventName, onOpenManual);
    return () => window.removeEventListener(NEW_YEAR_OFFER.openEventName, onOpenManual);
  }, []);

  const handleClose = useCallback(() => {
    hasDismissedOnLoad = true;
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(COUPON_CODE);
      } else {
        const el = document.createElement("textarea");
        el.value = COUPON_CODE;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleBookNow = () => {
    hasDismissedOnLoad = true;
    setIsOpen(false);
    const target = document.getElementById("sanctuary");
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 160);
    } else {
      navigate("/rooms");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && !countdown.expired && (
        <motion.div
          key="ny2027-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          role="dialog"
          aria-modal="true"
          aria-label="New Year 2027 Direct Booking Privilege"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0E1712]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={handleClose}
        >
          <motion.div
            key="ny2027-card"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-[420px] max-h-[92vh] overflow-y-auto overflow-x-hidden bg-[#FAF7F2] shadow-[0_32px_90px_rgba(0,0,0,0.42)] ring-1 ring-[#D4AF37]/40 md:max-w-[820px] md:grid-cols-[0.84fr_1.16fr]"
          >
            {/* Close button — anchored cleanly to top-right corner of card */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close invitation"
              className="absolute right-3.5 top-3.5 z-30 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#101C16]/55 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] md:right-5 md:top-5 md:border-[#C5A059]/35 md:bg-[#FAF7F2] md:text-[#5C554C] md:backdrop-blur-none md:hover:border-[#1B4332] md:hover:bg-[#1B4332]/5 md:hover:text-[#1B4332]"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {/* Left / Top Editorial Photograph */}
            <div className="relative h-32 w-full overflow-hidden bg-[#16231C] sm:h-48 md:h-auto md:min-h-[470px]">
              <img
                src="/media/resort/wedding-arch-bluehour.webp"
                alt="Shree Krishna Jungle Resort twilight courtyard"
                className="h-full w-full object-cover object-center scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101C16]/85 via-[#101C16]/25 to-[#101C16]/15"
              />
              {/* Fine inset gold corner rule */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#D4AF37]/30"
              />
              <div className="absolute bottom-6 left-7 right-7 text-[#FAF7F2]">
                <p className="text-[9.5px] font-medium uppercase tracking-[0.34em] text-[#D9BE78]">
                  Edition 2027
                </p>
                <p className="mt-1.5 font-serif text-xl font-light tracking-wide text-[#FAF7F2]">
                  Shree Krishna Jungle Resort
                </p>
                <p className="mt-1 text-[9.5px] uppercase tracking-[0.2em] text-[#FAF7F2]/75 whitespace-nowrap">
                  Khajuraho · Madhya Pradesh
                </p>
              </div>
            </div>

            {/* Right / Main Letterpress Content */}
            <div className="relative flex flex-col justify-center px-6 py-6 sm:px-10 sm:py-10 md:px-12">
              {/* Subtle inset double-frame border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#C5A059]/25 sm:inset-4"
              />

              <AnimatePresence mode="wait">
                {step === 1 ? (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 text-center"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9A7836]">
                      New Year 2027 Special
                    </p>

                    <h2 className="mt-4 font-serif text-[2rem] font-light leading-[1.12] tracking-tight text-[#1B4332] sm:text-[2.35rem]">
                      Welcome 2027
                      <span className="mt-0.5 block italic text-[#8E6A2C]">
                        in the Heart of Nature
                      </span>
                    </h2>

                    <div className="mx-auto my-5 flex items-center justify-center gap-3">
                      <span className="h-px w-10 bg-[#C5A059]/50" />
                      <span className="h-1.5 w-1.5 rotate-45 border border-[#C5A059]" />
                      <span className="h-px w-10 bg-[#C5A059]/50" />
                    </div>

                    <div className="mx-auto mb-5 flex flex-col items-center">
                      <div className="inline-flex items-baseline gap-2.5">
                        <span
                          className="font-serif text-[3.65rem] leading-none font-medium tracking-[-0.02em] text-[#1B4332]"
                          style={{ fontVariantNumeric: "lining-nums proportional-nums" }}
                        >
                          10<span className="text-[2.1rem] font-normal text-[#9A7836] ml-0.5">%</span>
                        </span>
                        <span className="text-[13px] font-semibold uppercase tracking-[0.32em] text-[#8E6A2C]">
                          Off
                        </span>
                      </div>
                      <span className="mt-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B6156] tabular-nums leading-relaxed">
                        <span className="block text-[#8E6A2C]">{formatOfferCountdown(countdown)}</span>
                        <span className="block">Ends 1 Jan 2027, 11:59 PM IST</span>
                      </span>
                    </div>

                    <p className="mx-auto max-w-xs text-[13.5px] font-light leading-relaxed text-[#53493E]">
                      Celebrate the New Year at Shree Krishna Jungle Resort, Khajuraho. Unlock a
                      private privilege code for direct website reservations.
                    </p>

                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#1B4332] px-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#143326] hover:text-[#E5C97B]"
                    >
                      Get Reward
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-4 text-[11px] tracking-[0.12em] text-[#7A6F62] transition-colors hover:text-[#1B4332]"
                    >
                      Enter Website
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, scale: 0.97, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 text-center"
                  >
                    {/* Subtle champagne-gold sparkle shimmer */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-8 h-0 w-0"
                    >
                      {GOLD_SHIMMER_PARTICLES.map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 45 }}
                          animate={{
                            x: p.x,
                            y: p.y,
                            opacity: [0, 0.9, 0],
                            scale: [0.5, 1.25, 0.4],
                          }}
                          transition={{
                            duration: 1.05,
                            delay: p.delay,
                            ease: "easeOut",
                          }}
                          style={{ width: p.size, height: p.size }}
                          className="absolute bg-[#C5A059]"
                        />
                      ))}
                    </div>

                    <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9A7836]">
                      Privilege Unlocked
                    </p>

                    <h2
                      className="mt-4 font-serif text-[2rem] font-light leading-[1.12] text-[#1B4332] sm:text-[2.25rem]"
                      style={{ fontVariantNumeric: "lining-nums proportional-nums" }}
                    >
                      Your 10% Off
                      <span className="mt-0.5 block italic text-[#8E6A2C]">
                        Reward is Ready
                      </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xs text-[13.5px] font-light leading-relaxed text-[#53493E]">
                      Present or mention this private code when reserving directly with our resort
                      desk.
                    </p>

                    {/* Ticket-style voucher box */}
                    <div className="mt-6 border border-dashed border-[#C5A059] bg-[#F2ECE0]/85 px-4 py-4">
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#7A6F62]">
                        Direct Booking Code
                      </p>
                      <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                        <span
                          className="min-w-0 font-serif text-[1.5rem] font-medium tracking-[0.16em] text-[#1B4332]"
                          style={{ fontVariantNumeric: "lining-nums proportional-nums" }}
                        >
                          {COUPON_CODE}
                        </span>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className={`inline-flex h-9 w-full shrink-0 items-center justify-center gap-1.5 px-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 sm:w-auto ${
                            copied
                              ? "bg-[#1B4332] text-[#E5C97B]"
                              : "border border-[#C5A059]/80 bg-[#FAF7F2] text-[#1B4332] hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-[#FAF7F2]"
                          }`}
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="mt-3.5 text-[10px] uppercase tracking-[0.2em] text-[#7A6F62] leading-relaxed tabular-nums">
                      <span className="block">Ends 1 Jan 2027, 11:59 PM IST</span>
                      <span className="block">Direct Bookings Only</span>
                    </p>

                    <button
                      type="button"
                      onClick={handleBookNow}
                      className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#1B4332] px-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF7F2] transition-all duration-300 hover:bg-[#143326] hover:text-[#E5C97B]"
                    >
                      Book Now
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-4 text-[11px] tracking-[0.12em] text-[#7A6F62] transition-colors hover:text-[#1B4332]"
                    >
                      Continue browsing
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
