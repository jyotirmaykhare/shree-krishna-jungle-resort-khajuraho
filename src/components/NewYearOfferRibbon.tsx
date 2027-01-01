import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { NEW_YEAR_OFFER, isNewYearOfferActive } from "../data/newYearOffer";

export default function NewYearOfferRibbon() {
  const { pathname } = useLocation();

  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(NEW_YEAR_OFFER.ribbonSessionKey) === "1";
    } catch {
      return false;
    }
  });
  const [visible, setVisible] = useState(pathname !== "/");
  const [active, setActive] = useState(() => isNewYearOfferActive());

  useEffect(() => {
    if (pathname !== "/") {
      setVisible(true);
      return;
    }
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive(isNewYearOfferActive());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  if (dismissed || !active) return null;

  const handleDismiss = (e: MouseEvent) => {
    e.stopPropagation();
    setDismissed(true);
    try {
      sessionStorage.setItem(NEW_YEAR_OFFER.ribbonSessionKey, "1");
    } catch {
      // ignore storage errors
    }
  };

  const handleOpen = () => {
    window.dispatchEvent(new Event(NEW_YEAR_OFFER.openEventName));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ny2027-pill"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            left: "max(1rem, env(safe-area-inset-left))",
          }}
          className={`fixed z-40 ${
            pathname === "/rooms"
              ? "bottom-[5.25rem] lg:bottom-[max(1rem,env(safe-area-inset-bottom))]"
              : "bottom-[4.75rem] min-[420px]:bottom-[max(1rem,env(safe-area-inset-bottom))]"
          }`}
        >
          <div className="group flex items-center border border-[#C5A059]/55 bg-[#FAF7F2]/94 shadow-[0_10px_30px_rgba(27,67,50,0.16)] backdrop-blur-md transition-all duration-300 hover:border-[#1B4332]/70 hover:bg-[#FAF7F2]">
            <button
              type="button"
              onClick={handleOpen}
              className="flex items-center gap-2.5 pl-4 pr-3 py-2.5 text-left"
              aria-label="Open New Year 2027 private offer"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C5A059] transition-transform duration-300 group-hover:scale-125"
              />
              <span className="font-serif text-[14px] italic tracking-wide text-[#1B4332] whitespace-nowrap">
                New Year 2027 Privilege
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-[#C5A059]/45" />
              <span className="hidden sm:inline-block text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#8E6A2C] whitespace-nowrap">
                10% Off
              </span>
            </button>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss offer"
              className="border-l border-[#C5A059]/25 px-2.5 py-2.5 text-[#7A6F62] transition-colors hover:text-[#1B4332]"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
