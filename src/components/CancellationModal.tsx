import { AnimatePresence, motion } from "motion/react";
import { X, ShieldCheck } from "lucide-react";
import { RESORT } from "../data/resort";

interface CancellationModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CancellationModal({ open, onClose }: CancellationModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancellation-policy-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#1A241E]/75 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-lg rounded-2xl dark-glass p-7 text-[#1F2A24] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B47B2B]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Guest Policy
                </div>
                <h2
                  id="cancellation-policy-title"
                  className="mt-2 font-serif text-3xl font-light text-[#1F2A24]"
                >
                  {RESORT.cancellationPolicyMeta.title}
                </h2>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5C554C]">
                  Last Updated: {RESORT.cancellationPolicyMeta.lastUpdated}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close cancellation policy"
                onClick={onClose}
                className="rounded-full p-1.5 text-[#5C554C] hover:bg-[#1F2A24]/10 hover:text-[#1F2A24] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#3E463F]">
              {RESORT.cancellationPolicyMeta.intro}
            </p>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E3B2B]">
              {RESORT.cancellationPolicyMeta.rulesHeading}
            </p>

            <div className="mt-3 space-y-4 divide-y divide-[#704E2A]/18">
              {RESORT.cancellationPolicy.map((item) => (
                <div key={item.window} className="pt-4 first:pt-0">
                  <p className="text-sm font-medium text-[#1F2A24]">{item.window}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C554C]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-[#5C554C]">
              No online payment is collected on this website. All reservations
              and changes are confirmed directly by our front desk at{" "}
              <a
                href={RESORT.phoneHref}
                className="font-medium text-[#B47B2B] hover:underline"
              >
                {RESORT.phoneDisplay}
              </a>
              .
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
