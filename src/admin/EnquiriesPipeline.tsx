import { useMemo, useState } from "react";
import { MessageCircle, Phone, Search, X } from "lucide-react";
import type { DbEnquiry, EnquiryStatus, EnquiryType } from "../lib/adminTypes";
import {
  ENQUIRY_STATUS_META,
  ENQUIRY_TYPE_LABELS,
  buildGuestTelUrl,
  buildGuestWhatsAppUrl,
  formatINR,
  formatPhoneDisplay,
  formatReceivedTime,
  formatShortDate,
  getEnquiryFolioMessage,
  shortRef,
} from "./frontDeskFormat";
import { GuestFolioDrawer, StatusPill } from "./frontDeskUi";

type EnquiryQuickStatus = "all" | "needs_reply" | "confirmed" | "closed";
type EnquiryKindFilter =
  | "all"
  | "room"
  | "wedding_event"
  | "wedding"
  | "event"
  | "festival"
  | "general";

const STATUS_PILLS: { id: EnquiryQuickStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "needs_reply", label: "Needs Reply" },
  { id: "confirmed", label: "Confirmed" },
  { id: "closed", label: "Closed" },
];

const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = [
  "new",
  "quoted",
  "follow_up",
  "converted",
  "closed",
];

interface EnquiriesPipelineProps {
  enquiries: DbEnquiry[];
  statusGroupFilter: EnquiryQuickStatus;
  onStatusGroupFilterChange: (next: EnquiryQuickStatus) => void;
  kindFilter: EnquiryKindFilter;
  onKindFilterChange: (next: EnquiryKindFilter) => void;
  onUpdateEnquiry: (
    id: string,
    patch: Partial<Pick<DbEnquiry, "status" | "assigned_quote_inr">>
  ) => Promise<void>;
  onNotify: (message: string, tone?: "success" | "error") => void;
}

export default function EnquiriesPipeline({
  enquiries,
  statusGroupFilter,
  onStatusGroupFilterChange,
  kindFilter,
  onKindFilterChange,
  onUpdateEnquiry,
  onNotify,
}: EnquiriesPipelineProps) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftQuote, setDraftQuote] = useState<string>("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (kindFilter === "wedding_event") {
        if (e.enquiry_type !== "wedding" && e.enquiry_type !== "event") return false;
      } else if (kindFilter !== "all" && e.enquiry_type !== (kindFilter as EnquiryType)) {
        return false;
      }

      if (statusGroupFilter !== "all") {
        const group = ENQUIRY_STATUS_META[e.status].group;
        if (statusGroupFilter === "closed" && group !== "completed" && group !== "cancelled") {
          return false;
        }
        if (statusGroupFilter !== "closed" && group !== statusGroupFilter) {
          return false;
        }
      }

      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        (e.message || "").toLowerCase().includes(q) ||
        ENQUIRY_TYPE_LABELS[e.enquiry_type].toLowerCase().includes(q)
      );
    });
  }, [enquiries, search, statusGroupFilter, kindFilter]);

  const selectedEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedId) ?? null,
    [enquiries, selectedId]
  );

  const openFolio = (enq: DbEnquiry) => {
    setDraftQuote(enq.assigned_quote_inr != null ? String(enq.assigned_quote_inr) : "");
    setSelectedId(enq.id);
  };

  const handleSaveEstimate = async () => {
    if (!selectedEnquiry) return;
    const trimmed = draftQuote.trim();
    const numeric = trimmed === "" ? null : Number(trimmed);
    if (numeric !== null && (Number.isNaN(numeric) || numeric < 0)) {
      onNotify("Please enter a valid rupee amount.", "error");
      return;
    }
    await onUpdateEnquiry(selectedEnquiry.id, { assigned_quote_inr: numeric });
  };

  return (
    <div className="space-y-4">
      {/* Smart Filter & Search Bar */}
      <div className="space-y-3 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-3.5 shadow-[0_2px_14px_rgba(27,67,50,0.03)] sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6A61]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest name, phone, or request..."
              className="h-10 w-full rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] pl-10 pr-9 text-sm text-[#2C2A26] outline-none transition-colors duration-150 focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#6E6A61] hover:bg-[#E7E1D5]/60 hover:text-[#2C2A26]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by request type"
            value={kindFilter}
            onChange={(e) => onKindFilterChange(e.target.value as EnquiryKindFilter)}
            className="h-10 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] px-3.5 text-sm text-[#2C2A26] outline-none transition-colors hover:border-[#B5904B] focus:border-[#1B4332]"
          >
            <option value="all">All Requests</option>
            <option value="wedding_event">Weddings &amp; Events</option>
            <option value="room">Room Stays</option>
            <option value="wedding">Weddings Only</option>
            <option value="event">Events Only</option>
            <option value="festival">Seasonal Dinners</option>
            <option value="general">General Questions</option>
          </select>
        </div>

        {/* One-Tap Status Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STATUS_PILLS.map((pill) => {
            const active = statusGroupFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => onStatusGroupFilterChange(pill.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? "border-[#1B4332] bg-[#1B4332] text-[#FFFFFF]"
                    : "border-[#E7E1D5] bg-[#FAF8F4] text-[#6E6A61] hover:border-[#B5904B] hover:text-[#2C2A26]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Editorial Hotel Register */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] shadow-[0_2px_14px_rgba(27,67,50,0.04)] md:block">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-[#E7E1D5] bg-[#FAF8F4] text-[11px] font-medium uppercase tracking-[0.1em] text-[#6E6A61]">
              <tr>
                <th className="px-5 py-3.5">Guest</th>
                <th className="px-5 py-3.5">Request / Date</th>
                <th className="px-5 py-3.5">Guests / Estimate</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {filtered.map((enq) => {
                const meta = ENQUIRY_STATUS_META[enq.status];
                const isCelebration =
                  enq.enquiry_type === "wedding" || enq.enquiry_type === "event";
                const waUrl = buildGuestWhatsAppUrl(
                  enq.phone,
                  enq.name,
                  getEnquiryFolioMessage(enq)
                );
                const telUrl = buildGuestTelUrl(enq.phone);

                return (
                  <tr
                    key={enq.id}
                    onClick={() => openFolio(enq)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[#FAF8F4]"
                  >
                    <td className="px-5 py-4 align-middle">
                      <p className="text-sm font-semibold text-[#2C2A26]">{enq.name}</p>
                      <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
                        {formatPhoneDisplay(enq.phone)}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-middle">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${
                            isCelebration
                              ? "border border-[#E7D8B6] bg-[#FAF6EB] text-[#8E6A28]"
                              : "border border-[#E7E1D5] bg-[#FAF8F4] text-[#57534E]"
                          }`}
                        >
                          {ENQUIRY_TYPE_LABELS[enq.enquiry_type]}
                        </span>
                        <span className="text-[13px] font-medium text-[#2C2A26] tabular-nums">
                          {formatShortDate(enq.preferred_date)}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-1 max-w-xs text-xs text-[#6E6A61]">
                        {enq.message || "—"}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-middle">
                      <p className="text-[13px] font-medium text-[#2C2A26] tabular-nums">
                        {formatINR(enq.assigned_quote_inr)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
                        {enq.guest_estimate} {enq.guest_estimate === 1 ? "Guest" : "Guests"}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-middle">
                      <StatusPill label={meta.label} tone={meta.tone} />
                    </td>

                    <td
                      className="px-5 py-4 align-middle text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Message ${enq.name} on WhatsApp`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#C3DFCF] bg-[#ECF5F0] px-2.5 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FFFFFF]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={telUrl}
                          aria-label={`Call ${enq.name}`}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E1D5] bg-[#FAF8F4] text-[#2C2A26] transition-colors hover:border-[#1B4332] hover:text-[#1B4332] ${
                            telUrl === "#" ? "pointer-events-none opacity-40" : ""
                          }`}
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </a>
                        <select
                          aria-label={`Change status for ${enq.name}`}
                          value={enq.status}
                          onChange={(e) =>
                            void onUpdateEnquiry(enq.id, {
                              status: e.target.value as EnquiryStatus,
                            })
                          }
                          className="h-8 rounded-lg border border-[#E7E1D5] bg-[#FFFFFF] px-2 text-xs text-[#2C2A26] outline-none transition-colors hover:border-[#B5904B] focus:border-[#1B4332]"
                        >
                          {ENQUIRY_STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {ENQUIRY_STATUS_META[s].label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <p className="font-serif text-xl text-[#1B4332]">
                      {enquiries.length === 0 ? "No guest enquiries yet" : "All caught up"}
                    </p>
                    <p className="mt-1 text-sm text-[#6E6A61]">
                      {enquiries.length === 0
                        ? "New website enquiries will appear here automatically."
                        : "No guest enquiries waiting for a reply right now."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Thumb-Friendly Luxury Guest Cards */}
      <div className="space-y-3 md:hidden">
        {filtered.map((enq) => {
          const meta = ENQUIRY_STATUS_META[enq.status];
          const isCelebration =
            enq.enquiry_type === "wedding" || enq.enquiry_type === "event";
          const waUrl = buildGuestWhatsAppUrl(
            enq.phone,
            enq.name,
            getEnquiryFolioMessage(enq)
          );
          const telUrl = buildGuestTelUrl(enq.phone);

          return (
            <article
              key={enq.id}
              className="rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-4 shadow-[0_2px_14px_rgba(27,67,50,0.04)]"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        isCelebration
                          ? "border border-[#E7D8B6] bg-[#FAF6EB] text-[#8E6A28]"
                          : "border border-[#E7E1D5] bg-[#FAF8F4] text-[#57534E]"
                      }`}
                    >
                      {ENQUIRY_TYPE_LABELS[enq.enquiry_type]}
                    </span>
                    <span className="text-[11px] text-[#6E6A61] tabular-nums">
                      {formatReceivedTime(enq.created_at)}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-serif text-xl font-medium text-[#1B4332]">
                    {enq.name}
                  </h3>
                  <p className="text-xs text-[#6E6A61] tabular-nums">
                    {formatPhoneDisplay(enq.phone)}
                  </p>
                </div>
                <StatusPill label={meta.label} tone={meta.tone} />
              </div>

              <div className="mt-3 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#6E6A61] tabular-nums">
                    {formatShortDate(enq.preferred_date)} · {enq.guest_estimate} Guests
                  </span>
                  <span className="font-semibold text-[#1B4332] tabular-nums">
                    {formatINR(enq.assigned_quote_inr)}
                  </span>
                </div>
                {enq.message && (
                  <p className="mt-1.5 line-clamp-2 leading-relaxed text-[#2C2A26]">
                    {enq.message}
                  </p>
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#C3DFCF] bg-[#ECF5F0] px-2 text-xs font-medium text-[#1B4332] transition-colors active:bg-[#DCECE3]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={telUrl}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] px-2 text-xs font-medium text-[#2C2A26] transition-colors active:bg-[#EFEAE0] ${
                    telUrl === "#" ? "pointer-events-none opacity-45" : ""
                  }`}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>Call</span>
                </a>
                <button
                  type="button"
                  onClick={() => openFolio(enq)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#1B4332] px-2 text-xs font-medium text-[#FFFFFF] transition-colors active:bg-[#133024]"
                >
                  Details
                </button>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] px-5 py-10 text-center shadow-[0_2px_14px_rgba(27,67,50,0.03)]">
            <p className="font-serif text-xl text-[#1B4332]">
              {enquiries.length === 0 ? "No guest enquiries yet" : "All caught up"}
            </p>
            <p className="mt-1 text-sm text-[#6E6A61]">
              {enquiries.length === 0
                ? "New website enquiries will appear here automatically."
                : "No guest enquiries waiting for a reply right now."}
            </p>
          </div>
        )}
      </div>

      {/* Guest Folio Slide-Over Drawer */}
      {selectedEnquiry && (
        <GuestFolioDrawer
          open={true}
          onClose={() => setSelectedId(null)}
          guestName={selectedEnquiry.name}
          subtitleTag={ENQUIRY_TYPE_LABELS[selectedEnquiry.enquiry_type]}
          receivedText={formatReceivedTime(selectedEnquiry.created_at)}
          refTag={shortRef(selectedEnquiry.id)}
          currentStatus={selectedEnquiry.status}
          statusOptions={[
            { value: "new", label: "Needs Reply" },
            { value: "quoted", label: "Quote Sent" },
            { value: "converted", label: "Confirmed Stay" },
            { value: "closed", label: "Closed" },
          ]}
          onStatusChange={(next) =>
            void onUpdateEnquiry(selectedEnquiry.id, { status: next as EnquiryStatus })
          }
          summaryItems={[
            {
              label: "Preferred Date",
              value: formatShortDate(selectedEnquiry.preferred_date),
            },
            {
              label: "Expected Guests",
              value: `${selectedEnquiry.guest_estimate} ${
                selectedEnquiry.guest_estimate === 1 ? "Guest" : "Guests"
              }`,
            },
            {
              label: "Estimate",
              value: formatINR(selectedEnquiry.assigned_quote_inr),
            },
            {
              label: "Request Type",
              value: ENQUIRY_TYPE_LABELS[selectedEnquiry.enquiry_type],
            },
            {
              label: "Phone Number",
              value: formatPhoneDisplay(selectedEnquiry.phone),
              copyValue: selectedEnquiry.phone,
            },
            {
              label: "Email",
              value: selectedEnquiry.email || "—",
              copyValue: selectedEnquiry.email || undefined,
            },
          ]}
          noteText={selectedEnquiry.message}
          phoneHref={buildGuestTelUrl(selectedEnquiry.phone)}
          whatsAppHref={buildGuestWhatsAppUrl(
            selectedEnquiry.phone,
            selectedEnquiry.name,
            getEnquiryFolioMessage(selectedEnquiry)
          )}
          onCopySuccess={(msg) => onNotify(msg)}
          extraSection={
            <div className="rounded-2xl border border-[#E7E1D5] bg-[#FAF8F4] p-4">
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
                  Indicative Estimate (₹)
                </span>
                <div className="mt-2 flex gap-2">
                  <input
                    type="number"
                    min={0}
                    value={draftQuote}
                    onChange={(e) => setDraftQuote(e.target.value)}
                    placeholder="Enter amount"
                    className="h-10 flex-1 rounded-xl border border-[#DFDAD0] bg-[#FFFFFF] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332]"
                  />
                  <button
                    type="button"
                    onClick={() => void handleSaveEstimate()}
                    className="h-10 rounded-xl bg-[#1B4332] px-4 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
                  >
                    Save Estimate
                  </button>
                </div>
              </label>
            </div>
          }
        />
      )}
    </div>
  );
}
