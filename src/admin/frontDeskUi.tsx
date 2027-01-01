import { useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, MessageCircle, Phone, X } from "lucide-react";
import type { ReactNode } from "react";
import type { PillTone } from "./frontDeskFormat";

const TONE_CLASSES: Record<PillTone, { wrapper: string; dot: string }> = {
  amber: {
    wrapper: "bg-[#FEF7E6] text-[#9A6700] border border-[#F3D9A4]",
    dot: "bg-[#D18D17]",
  },
  forest: {
    wrapper: "bg-[#ECF5F0] text-[#1B4332] border border-[#C3DFCF]",
    dot: "bg-[#1B4332]",
  },
  stone: {
    wrapper: "bg-[#F2EFE9] text-[#57534E] border border-[#DFDAD0]",
    dot: "bg-[#8A8479]",
  },
  terracotta: {
    wrapper: "bg-[#FDF0EE] text-[#9B3B2E] border border-[#F2C9C2]",
    dot: "bg-[#B84A39]",
  },
};

export function StatusPill({
  label,
  tone,
  className = "",
}: {
  label: string;
  tone: PillTone;
  className?: string;
}) {
  const styles = TONE_CLASSES[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium leading-none tracking-[0.01em] ${styles.wrapper} ${className}`}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`} />
      {label}
    </span>
  );
}

export function ToastBanner({
  message,
  tone = "success",
  onDismiss,
}: {
  message: string | null;
  tone?: "success" | "error";
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[120] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0"
    >
      <div
        className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-[0_12px_32px_rgba(27,67,50,0.14)] ${
          tone === "error"
            ? "border-[#F2C9C2] bg-[#FDF0EE] text-[#9B3B2E]"
            : "border-[#C3DFCF] bg-[#FFFFFF] text-[#1B4332]"
        }`}
      >
        <CheckCircle2
          className={`h-4 w-4 shrink-0 ${
            tone === "error" ? "text-[#B84A39]" : "text-[#1B4332]"
          }`}
        />
        <span className="flex-1 text-[13px] font-medium leading-snug">{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-md p-1 text-[#6E6A61] transition-colors hover:bg-[#FAF8F4] hover:text-[#2C2A26]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function FrontDeskSkeleton() {
  return (
    <div className="space-y-4" aria-label="Loading guest details">
      {/* Desktop table skeleton */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] md:block">
        <div className="h-11 border-b border-[#E7E1D5] bg-[#FAF8F4]" />
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="flex items-center gap-6 border-b border-[#EFEAE0] px-5 py-4 last:border-b-0"
          >
            <div className="flex-1 space-y-2">
              <div className="h-4 w-36 animate-pulse rounded bg-[#ECE7DD]" />
              <div className="h-3 w-28 animate-pulse rounded bg-[#ECE7DD]" />
            </div>
            <div className="h-4 w-32 animate-pulse rounded bg-[#ECE7DD]" />
            <div className="h-4 w-20 animate-pulse rounded bg-[#ECE7DD]" />
            <div className="h-6 w-24 animate-pulse rounded-full bg-[#ECE7DD]" />
            <div className="h-8 w-28 animate-pulse rounded-lg bg-[#ECE7DD]" />
          </div>
        ))}
      </div>

      {/* Mobile card skeletons */}
      <div className="space-y-3 md:hidden">
        {[0, 1, 2].map((card) => (
          <div
            key={card}
            className="space-y-3 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-4 shadow-[0_2px_14px_rgba(27,67,50,0.04)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-5 w-36 animate-pulse rounded bg-[#ECE7DD]" />
              <div className="h-6 w-24 animate-pulse rounded-full bg-[#ECE7DD]" />
            </div>
            <div className="h-16 w-full animate-pulse rounded-xl bg-[#FAF8F4]" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-10 animate-pulse rounded-xl bg-[#ECE7DD]" />
              <div className="h-10 animate-pulse rounded-xl bg-[#ECE7DD]" />
              <div className="h-10 animate-pulse rounded-xl bg-[#ECE7DD]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface FolioDetailItem {
  label: string;
  value: string;
  copyValue?: string;
}

export interface FolioStatusOption {
  value: string;
  label: string;
}

export function GuestFolioDrawer({
  open,
  onClose,
  guestName,
  subtitleTag,
  receivedText,
  refTag,
  currentStatus,
  statusOptions,
  onStatusChange,
  summaryItems,
  noteHeading = "Guest Message & Requests",
  noteText,
  phoneHref,
  whatsAppHref,
  onCopySuccess,
  extraSection,
}: {
  open: boolean;
  onClose: () => void;
  guestName: string;
  subtitleTag?: string;
  receivedText: string;
  refTag: string;
  currentStatus: string;
  statusOptions: FolioStatusOption[];
  onStatusChange: (nextStatus: string) => void;
  summaryItems: FolioDetailItem[];
  noteHeading?: string;
  noteText?: string | null;
  phoneHref: string;
  whatsAppHref: string;
  onCopySuccess: (text: string) => void;
  extraSection?: ReactNode;
}) {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async (label: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedLabel(label);
      onCopySuccess(`${label} copied`);
      window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      onCopySuccess("Could not copy automatically");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-label={`Guest Folio for ${guestName}`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close guest details"
        onClick={onClose}
        className="fixed inset-0 bg-[#1B241E]/40 backdrop-blur-[2px] transition-opacity duration-200"
      />

      {/* Drawer / Bottom Sheet */}
      <div className="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#E7E1D5] bg-[#FFFFFF] shadow-[0_24px_64px_rgba(27,67,50,0.18)] sm:max-h-none sm:h-full sm:w-full sm:max-w-[460px] sm:rounded-none sm:rounded-l-2xl sm:border-r-0">
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-[#DFDAD0]" />
        </div>

        {/* Gold hairline top accent */}
        <div className="hidden h-[2px] w-full bg-[#B5904B]/60 sm:block" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E1D5] px-5 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#6E6A61]">
              {subtitleTag && (
                <span className="rounded-full border border-[#E7D8B6] bg-[#FAF6EB] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8E6A28]">
                  {subtitleTag}
                </span>
              )}
              <span className="tabular-nums">{refTag}</span>
            </div>
            <h3 className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#1B4332]">
              {guestName}
            </h3>
            <p className="mt-1 text-xs text-[#6E6A61] tabular-nums">
              Received {receivedText}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full border border-[#E7E1D5] p-2 text-[#6E6A61] transition-colors duration-150 hover:bg-[#FAF8F4] hover:text-[#2C2A26]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Status Control Bar */}
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Update Status
            </p>
            <div className="grid grid-cols-2 gap-2">
              {statusOptions.map((opt) => {
                const active = currentStatus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onStatusChange(opt.value)}
                    className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-150 ${
                      active
                        ? "border-[#1B4332] bg-[#1B4332] text-[#FFFFFF] shadow-sm"
                        : "border-[#E7E1D5] bg-[#FAF8F4] text-[#2C2A26] hover:border-[#B5904B] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stay & Request Summary Card */}
          <div className="rounded-2xl border border-[#E7E1D5] bg-[#FAF8F4] p-4">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Stay &amp; Guest Details
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3.5">
              {summaryItems.map((item) => (
                <div key={item.label} className="min-w-0">
                  <p className="text-[11px] text-[#6E6A61]">{item.label}</p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <p className="truncate text-[13px] font-medium text-[#2C2A26] tabular-nums">
                      {item.value || "—"}
                    </p>
                    {item.copyValue && item.copyValue !== "—" && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.label, item.copyValue!)}
                        aria-label={`Copy ${item.label}`}
                        className="shrink-0 rounded p-1 text-[#6E6A61] transition-colors hover:bg-[#E7E1D5]/60 hover:text-[#1B4332]"
                      >
                        {copiedLabel === item.label ? (
                          <Check className="h-3.5 w-3.5 text-[#1B4332]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guest Note Block */}
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              {noteHeading}
            </p>
            <div className="rounded-2xl border border-[#E7E1D5] border-l-2 border-l-[#B5904B] bg-[#FAF8F4] px-4 py-3.5 text-[13px] leading-relaxed text-[#2C2A26]">
              {noteText && noteText.trim() ? noteText : "No special note shared yet."}
            </div>
          </div>

          {extraSection}
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#E7E1D5] bg-[#FFFFFF] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          <a
            href={phoneHref}
            className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-4 py-2.5 text-sm font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#1B4332] hover:text-[#1B4332] ${
              phoneHref === "#" ? "pointer-events-none opacity-45" : ""
            }`}
          >
            <Phone className="h-4 w-4" /> Call Guest
          </a>
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#133024]"
          >
            <MessageCircle className="h-4 w-4" /> Reply on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
