import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  Download,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  Search,
  Upload,
  X,
} from "lucide-react";
import type {
  BookingSource,
  BookingStatus,
  DbBooking,
  DbPackage,
  DbRoom,
  MealPlanCode,
} from "../lib/adminTypes";
import { downloadCsv, parseCsvLine } from "./csvUtils";
import {
  BOOKING_SOURCE_LABELS,
  BOOKING_STATUS_META,
  MEAL_PLAN_LABELS,
  MEAL_PLAN_SHORT,
  buildGuestTelUrl,
  buildGuestWhatsAppUrl,
  calcNights,
  formatDayMonth,
  formatINR,
  formatPhoneDisplay,
  formatReceivedTime,
  formatShortDate,
  getBookingFolioMessage,
  getRoomName,
  shortRef,
} from "./frontDeskFormat";
import { GuestFolioDrawer, StatusPill } from "./frontDeskUi";

const SOURCES: BookingSource[] = [
  "website",
  "whatsapp",
  "phone",
  "walkin",
  "ota",
  "legacy_import",
];

const STATUSES: BookingStatus[] = [
  "inquiry",
  "tentative",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
];

const MEAL_PLANS: MealPlanCode[] = ["EP", "CP", "MAP", "AP"];

type QuickFilter = "all" | "needs_reply" | "confirmed" | "completed" | "cancelled";

const FILTER_PILLS: { id: QuickFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "needs_reply", label: "Needs Reply" },
  { id: "confirmed", label: "Confirmed" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
];

interface BookingsLedgerProps {
  bookings: DbBooking[];
  rooms: DbRoom[];
  packages: DbPackage[];
  statusGroupFilter: QuickFilter;
  onStatusGroupFilterChange: (next: QuickFilter) => void;
  onSaveBooking: (
    booking: Omit<DbBooking, "id" | "created_at">,
    existingId?: string
  ) => Promise<void>;
  onUpdateStatus: (id: string, status: BookingStatus) => Promise<void>;
  onBulkImport: (rows: Omit<DbBooking, "id" | "created_at">[]) => Promise<void>;
  onNotify: (message: string, tone?: "success" | "error") => void;
}

export default function BookingsLedger({
  bookings,
  rooms,
  packages,
  statusGroupFilter,
  onStatusGroupFilterChange,
  onSaveBooking,
  onUpdateStatus,
  onBulkImport,
  onNotify,
}: BookingsLedgerProps) {
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [importText, setImportText] = useState(
    "booking_code,guest_name,guest_phone,check_in,check_out,guests_count,meal_plan,quoted_total_inr,status,notes\nSKJR-REG-201,Past Register Guest,+91 98000 11111,2026-09-12,2026-09-14,4,CP,8400,completed,Added from resort register"
  );

  const createEmptyForm = (): Omit<DbBooking, "id" | "created_at"> => ({
    booking_code: `SKJR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
    source: "whatsapp",
    room_id: rooms[0]?.id ?? null,
    package_id: null,
    guest_name: "",
    guest_phone: "",
    guest_email: null,
    check_in: new Date().toISOString().slice(0, 10),
    check_out: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    guests_count: 2,
    extra_beds: 0,
    meal_plan: "CP",
    quoted_total_inr: rooms[0]?.base_rate_inr ?? 2500,
    status: "inquiry",
    notes: "",
  });

  const [form, setForm] = useState<Omit<DbBooking, "id" | "created_at">>(createEmptyForm);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (
        statusGroupFilter !== "all" &&
        BOOKING_STATUS_META[b.status].group !== statusGroupFilter
      ) {
        return false;
      }
      if (!q) return true;
      const roomName = getRoomName(b.room_id, rooms).toLowerCase();
      return (
        b.guest_name.toLowerCase().includes(q) ||
        b.guest_phone.toLowerCase().includes(q) ||
        roomName.includes(q) ||
        b.booking_code.toLowerCase().includes(q)
      );
    });
  }, [bookings, rooms, search, statusGroupFilter]);

  const selectedBooking = useMemo(
    () => bookings.find((b) => b.id === selectedId) ?? null,
    [bookings, selectedId]
  );

  const openAdd = () => {
    setEditingId(undefined);
    setForm(createEmptyForm());
    setFormOpen(true);
  };

  const openEdit = (b: DbBooking) => {
    setSelectedId(null);
    setEditingId(b.id);
    setForm({
      booking_code: b.booking_code,
      source: b.source,
      room_id: b.room_id,
      package_id: b.package_id,
      guest_name: b.guest_name,
      guest_phone: b.guest_phone,
      guest_email: b.guest_email,
      check_in: b.check_in,
      check_out: b.check_out,
      guests_count: b.guests_count,
      extra_beds: b.extra_beds,
      meal_plan: b.meal_plan,
      quoted_total_inr: b.quoted_total_inr,
      status: b.status,
      notes: b.notes,
    });
    setFormOpen(true);
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSaveBooking(form, editingId);
    setFormOpen(false);
  };

  const handleExportList = () => {
    downloadCsv(
      "shree-krishna-room-bookings.csv",
      [
        "Reference",
        "Booked Via",
        "Guest Name",
        "Phone",
        "Check In",
        "Check Out",
        "Guests",
        "Meal Plan",
        "Amount (INR)",
        "Status",
        "Notes",
      ],
      filtered.map((b) => [
        b.booking_code,
        BOOKING_SOURCE_LABELS[b.source],
        b.guest_name,
        b.guest_phone,
        b.check_in,
        b.check_out,
        b.guests_count,
        MEAL_PLAN_LABELS[b.meal_plan],
        b.quoted_total_inr,
        BOOKING_STATUS_META[b.status].label,
        b.notes,
      ])
    );
    onNotify("Room bookings list downloaded");
  };

  const handleImportSubmit = async () => {
    const lines = importText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      onNotify("Please paste at least one guest row to import.", "error");
      return;
    }
    const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
    const rows: Omit<DbBooking, "id" | "created_at">[] = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i]);
      const get = (key: string) => {
        const idx = headers.indexOf(key);
        return idx >= 0 ? cols[idx] || "" : "";
      };
      const name = get("guest_name");
      if (!name) continue;
      rows.push({
        booking_code:
          get("booking_code") || `SKJR-REG-${Date.now().toString().slice(-4)}-${i}`,
        source: "legacy_import",
        room_id: null,
        package_id: null,
        guest_name: name,
        guest_phone: get("guest_phone") || "—",
        guest_email: get("guest_email") || null,
        check_in: get("check_in") || new Date().toISOString().slice(0, 10),
        check_out:
          get("check_out") || get("check_in") || new Date().toISOString().slice(0, 10),
        guests_count: Number(get("guests_count")) || 2,
        extra_beds: Number(get("extra_beds")) || 0,
        meal_plan: (["EP", "CP", "MAP", "AP"].includes(get("meal_plan"))
          ? get("meal_plan")
          : "CP") as MealPlanCode,
        quoted_total_inr: Number(get("quoted_total_inr")) || 0,
        status: (STATUSES.includes(get("status") as BookingStatus)
          ? get("status")
          : "completed") as BookingStatus,
        notes: get("notes") || "Added from past resort register",
      });
    }

    if (rows.length > 0) {
      await onBulkImport(rows);
    }
    setImportOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Smart Filter & Search Bar */}
      <div className="space-y-3 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-3.5 shadow-[0_2px_14px_rgba(27,67,50,0.03)] sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6A61]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest name, phone, or room..."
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

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] px-3.5 text-xs font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#B5904B] hover:text-[#1B4332]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Past Register</span>
              <span className="sm:hidden">Import</span>
            </button>
            <button
              type="button"
              onClick={handleExportList}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] px-3.5 text-xs font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#B5904B] hover:text-[#1B4332]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={openAdd}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] px-4 text-xs font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#133024] sm:flex-none"
            >
              <Plus className="h-4 w-4" />
              <span>New Booking</span>
            </button>
          </div>
        </div>

        {/* One-Tap Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FILTER_PILLS.map((pill) => {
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
                <th className="px-5 py-3.5">Stay / Room</th>
                <th className="px-5 py-3.5">Guests / Value</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Quick Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {filtered.map((b) => {
                const nights = calcNights(b.check_in, b.check_out);
                const roomName = getRoomName(b.room_id, rooms);
                const meta = BOOKING_STATUS_META[b.status];
                const waUrl = buildGuestWhatsAppUrl(
                  b.guest_phone,
                  b.guest_name,
                  getBookingFolioMessage(b, roomName)
                );
                const telUrl = buildGuestTelUrl(b.guest_phone);

                return (
                  <tr
                    key={b.id}
                    onClick={() => setSelectedId(b.id)}
                    className="cursor-pointer transition-colors duration-150 hover:bg-[#FAF8F4]"
                  >
                    <td className="px-5 py-4 align-middle">
                      <p className="text-sm font-semibold text-[#2C2A26]">
                        {b.guest_name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
                        {formatPhoneDisplay(b.guest_phone)}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-middle">
                      <p className="text-[13px] font-medium text-[#2C2A26] tabular-nums">
                        {formatDayMonth(b.check_in)} → {formatDayMonth(b.check_out)}
                        <span className="ml-1.5 text-xs font-normal text-[#6E6A61]">
                          ({nights} {nights === 1 ? "Night" : "Nights"})
                        </span>
                      </p>
                      <p className="mt-0.5 text-xs text-[#6E6A61]">
                        {roomName !== "—" ? roomName : "Room to be assigned"}
                        <span className="mx-1.5 text-[#DFDAD0]">·</span>
                        {MEAL_PLAN_SHORT[b.meal_plan]}
                      </p>
                    </td>

                    <td className="px-5 py-4 align-middle">
                      <p className="text-[13px] font-medium text-[#2C2A26] tabular-nums">
                        {formatINR(b.quoted_total_inr)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
                        {b.guests_count} {b.guests_count === 1 ? "Guest" : "Guests"}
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
                          aria-label={`Message ${b.guest_name} on WhatsApp`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#C3DFCF] bg-[#ECF5F0] px-2.5 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FFFFFF]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={telUrl}
                          aria-label={`Call ${b.guest_name}`}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E1D5] bg-[#FAF8F4] text-[#2C2A26] transition-colors hover:border-[#1B4332] hover:text-[#1B4332] ${
                            telUrl === "#" ? "pointer-events-none opacity-40" : ""
                          }`}
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </a>
                        <select
                          aria-label={`Change status for ${b.guest_name}`}
                          value={b.status}
                          onChange={(e) =>
                            void onUpdateStatus(b.id, e.target.value as BookingStatus)
                          }
                          className="h-8 rounded-lg border border-[#E7E1D5] bg-[#FFFFFF] px-2 text-xs text-[#2C2A26] outline-none transition-colors hover:border-[#B5904B] focus:border-[#1B4332]"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {BOOKING_STATUS_META[s].label}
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
                      {bookings.length === 0 ? "No room bookings yet" : "All caught up"}
                    </p>
                    <p className="mt-1 text-sm text-[#6E6A61]">
                      {bookings.length === 0
                        ? "Upcoming bookings will appear here automatically."
                        : "No room bookings match this view right now."}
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
        {filtered.map((b) => {
          const nights = calcNights(b.check_in, b.check_out);
          const roomName = getRoomName(b.room_id, rooms);
          const meta = BOOKING_STATUS_META[b.status];
          const waUrl = buildGuestWhatsAppUrl(
            b.guest_phone,
            b.guest_name,
            getBookingFolioMessage(b, roomName)
          );
          const telUrl = buildGuestTelUrl(b.guest_phone);

          return (
            <article
              key={b.id}
              className="rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-4 shadow-[0_2px_14px_rgba(27,67,50,0.04)]"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <h3 className="truncate font-serif text-xl font-medium text-[#1B4332]">
                    {b.guest_name}
                  </h3>
                  <p className="text-xs text-[#6E6A61] tabular-nums">
                    {formatPhoneDisplay(b.guest_phone)}
                  </p>
                </div>
                <StatusPill label={meta.label} tone={meta.tone} />
              </div>

              {/* Middle Soft Linen Summary */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3 text-xs">
                <div>
                  <p className="text-[11px] text-[#6E6A61]">Stay Dates</p>
                  <p className="mt-0.5 font-medium text-[#2C2A26] tabular-nums">
                    {formatDayMonth(b.check_in)} – {formatDayMonth(b.check_out)}
                  </p>
                  <p className="text-[11px] text-[#6E6A61]">
                    {nights} {nights === 1 ? "Night" : "Nights"}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6E6A61]">Room &amp; Estimate</p>
                  <p className="mt-0.5 truncate font-medium text-[#2C2A26]">
                    {roomName !== "—" ? roomName : "To be assigned"}
                  </p>
                  <p className="text-[11px] font-medium text-[#1B4332] tabular-nums">
                    {b.guests_count} Guests · {formatINR(b.quoted_total_inr)}
                  </p>
                </div>
              </div>

              {/* Bottom Equal-Height One-Thumb Actions */}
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
                  onClick={() => setSelectedId(b.id)}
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
              {bookings.length === 0 ? "No room bookings yet" : "All caught up"}
            </p>
            <p className="mt-1 text-sm text-[#6E6A61]">
              {bookings.length === 0
                ? "Upcoming bookings will appear here automatically."
                : "No room bookings match this view right now."}
            </p>
          </div>
        )}
      </div>

      {/* Guest Folio Slide-Over Drawer */}
      {selectedBooking && (() => {
        const roomName = getRoomName(selectedBooking.room_id, rooms);
        const nights = calcNights(selectedBooking.check_in, selectedBooking.check_out);
        const pkgName = selectedBooking.package_id
          ? packages.find((p) => p.id === selectedBooking.package_id)?.title || "—"
          : "—";

        return (
          <GuestFolioDrawer
            open={true}
            onClose={() => setSelectedId(null)}
            guestName={selectedBooking.guest_name}
            subtitleTag={BOOKING_SOURCE_LABELS[selectedBooking.source]}
            receivedText={formatReceivedTime(selectedBooking.created_at)}
            refTag={shortRef(selectedBooking.booking_code)}
            currentStatus={selectedBooking.status}
            statusOptions={[
              { value: "inquiry", label: "Needs Reply" },
              { value: "confirmed", label: "Confirmed Stay" },
              { value: "completed", label: "Completed" },
              { value: "cancelled", label: "Cancelled" },
            ]}
            onStatusChange={(next) =>
              void onUpdateStatus(selectedBooking.id, next as BookingStatus)
            }
            summaryItems={[
              { label: "Check-in", value: formatShortDate(selectedBooking.check_in) },
              { label: "Check-out", value: formatShortDate(selectedBooking.check_out) },
              {
                label: "Duration",
                value: `${nights} ${nights === 1 ? "Night" : "Nights"}`,
              },
              {
                label: "Guests",
                value: `${selectedBooking.guests_count} ${
                  selectedBooking.guests_count === 1 ? "Guest" : "Guests"
                }`,
              },
              { label: "Room Type", value: roomName },
              { label: "Meal Plan", value: MEAL_PLAN_LABELS[selectedBooking.meal_plan] },
              {
                label: "Estimate",
                value: formatINR(selectedBooking.quoted_total_inr),
              },
              { label: "Event Package", value: pkgName },
              {
                label: "Phone Number",
                value: formatPhoneDisplay(selectedBooking.guest_phone),
                copyValue: selectedBooking.guest_phone,
              },
              {
                label: "Email",
                value: selectedBooking.guest_email || "—",
                copyValue: selectedBooking.guest_email || undefined,
              },
            ]}
            noteText={selectedBooking.notes}
            phoneHref={buildGuestTelUrl(selectedBooking.guest_phone)}
            whatsAppHref={buildGuestWhatsAppUrl(
              selectedBooking.guest_phone,
              selectedBooking.guest_name,
              getBookingFolioMessage(selectedBooking, roomName)
            )}
            onCopySuccess={(msg) => onNotify(msg)}
            extraSection={
              <button
                type="button"
                onClick={() => openEdit(selectedBooking)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E7E1D5] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#2C2A26] transition-colors hover:border-[#B5904B] hover:text-[#1B4332]"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit Stay Details
              </button>
            }
          />
        );
      })()}

      {/* Add / Edit Booking Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1B241E]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleFormSubmit}
            className="max-h-[90vh] w-full max-w-xl space-y-5 overflow-y-auto rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-6 text-[#2C2A26] shadow-[0_24px_60px_rgba(27,67,50,0.18)]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#EFEAE0] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1B4332]">
                  {editingId ? "Edit Room Booking" : "New Room Booking"}
                </h3>
                <p className="mt-0.5 text-xs text-[#6E6A61]">
                  Keep guest arrival details and tariffs neat in one place.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-[#6E6A61] hover:bg-[#FAF8F4] hover:text-[#2C2A26]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3.5 text-xs sm:grid-cols-2">
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Guest Name</span>
                <input
                  required
                  value={form.guest_name}
                  onChange={(e) => setForm({ ...form, guest_name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Phone Number</span>
                <input
                  required
                  value={form.guest_phone}
                  onChange={(e) => setForm({ ...form, guest_phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Check-in Date</span>
                <input
                  type="date"
                  required
                  value={form.check_in}
                  onChange={(e) => setForm({ ...form, check_in: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Check-out Date</span>
                <input
                  type="date"
                  required
                  value={form.check_out}
                  onChange={(e) => setForm({ ...form, check_out: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Room Type</span>
                <select
                  value={form.room_id || ""}
                  onChange={(e) => setForm({ ...form, room_id: e.target.value || null })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                >
                  <option value="">To be assigned</option>
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Event Package</span>
                <select
                  value={form.package_id || ""}
                  onChange={(e) =>
                    setForm({ ...form, package_id: e.target.value || null })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                >
                  <option value="">None</option>
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Guests</span>
                <input
                  type="number"
                  min={1}
                  value={form.guests_count}
                  onChange={(e) =>
                    setForm({ ...form, guests_count: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Meal Plan</span>
                <select
                  value={form.meal_plan}
                  onChange={(e) =>
                    setForm({ ...form, meal_plan: e.target.value as MealPlanCode })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                >
                  {MEAL_PLANS.map((m) => (
                    <option key={m} value={m}>
                      {MEAL_PLAN_LABELS[m]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Booked Via</span>
                <select
                  value={form.source}
                  onChange={(e) =>
                    setForm({ ...form, source: e.target.value as BookingSource })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                >
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {BOOKING_SOURCE_LABELS[s]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Total Estimate (₹)</span>
                <input
                  type="number"
                  min={0}
                  value={form.quoted_total_inr}
                  onChange={(e) =>
                    setForm({ ...form, quoted_total_inr: Number(e.target.value) || 0 })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label className="sm:col-span-2">
                <span className="text-[11px] font-medium text-[#6E6A61]">Guest Notes / Special Requests</span>
                <textarea
                  rows={2}
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional notes about rooms, arrival time, or preferences..."
                  className="mt-1 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
            </div>

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="min-h-[42px] rounded-xl border border-[#E7E1D5] px-5 text-sm font-medium text-[#6E6A61] transition-colors hover:bg-[#FAF8F4] hover:text-[#2C2A26]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-xl bg-[#1B4332] px-6 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
              >
                Save Booking
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Past Register Import Modal */}
      {importOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1B241E]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl space-y-4 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-6 text-[#2C2A26] shadow-[0_24px_60px_rgba(27,67,50,0.18)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1B4332]">
                  Add Past Register Entries
                </h3>
                <p className="mt-1 text-xs text-[#6E6A61]">
                  Paste spreadsheet rows below (keep the first heading row) to bring old stays into your ledger.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImportOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-[#6E6A61] hover:bg-[#FAF8F4] hover:text-[#2C2A26]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              className="w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] p-3 font-mono text-xs text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            />
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setImportOpen(false)}
                className="min-h-[42px] rounded-xl border border-[#E7E1D5] px-5 text-sm font-medium text-[#6E6A61] hover:bg-[#FAF8F4]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleImportSubmit()}
                className="min-h-[42px] rounded-xl bg-[#1B4332] px-6 text-sm font-medium text-[#FFFFFF] hover:bg-[#133024]"
              >
                Add Entries
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
