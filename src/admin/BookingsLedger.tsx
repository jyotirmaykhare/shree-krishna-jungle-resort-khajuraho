import { FormEvent, useMemo, useState } from "react";
import { Download, Plus, Search, Upload, X, Pencil } from "lucide-react";
import {
  BookingSource,
  BookingStatus,
  DbBooking,
  DbPackage,
  DbRoom,
  MealPlanCode,
} from "../lib/adminTypes";
import { downloadCsv, parseCsvLine } from "./csvUtils";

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

interface BookingsLedgerProps {
  bookings: DbBooking[];
  rooms: DbRoom[];
  packages: DbPackage[];
  onSaveBooking: (booking: Omit<DbBooking, "id" | "created_at">, existingId?: string) => Promise<void>;
  onUpdateStatus: (id: string, status: BookingStatus) => Promise<void>;
  onBulkImport: (rows: Omit<DbBooking, "id" | "created_at">[]) => Promise<void>;
}

export default function BookingsLedger({
  bookings,
  rooms,
  packages,
  onSaveBooking,
  onUpdateStatus,
  onBulkImport,
}: BookingsLedgerProps) {
  const [search, setSearch] = useState("");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [csvText, setCsvText] = useState(
    "booking_code,guest_name,guest_phone,check_in,check_out,guests_count,meal_plan,quoted_total_inr,status,notes\nSKJR-LEGACY-201,Old Register Guest,+91 98000 11111,2026-09-12,2026-09-14,4,CP,8400,completed,Imported historical record"
  );

  const emptyForm: Omit<DbBooking, "id" | "created_at"> = {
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
    quoted_total_inr: rooms[0]?.base_rate_inr ?? 2800,
    status: "inquiry",
    notes: "",
  };
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (sourceFilter !== "all" && b.source !== sourceFilter) return false;
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.booking_code.toLowerCase().includes(q) ||
        b.guest_name.toLowerCase().includes(q) ||
        b.guest_phone.toLowerCase().includes(q)
      );
    });
  }, [bookings, search, sourceFilter, statusFilter]);

  const openAdd = () => {
    setEditingId(undefined);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const openEdit = (b: DbBooking) => {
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

  const handleCsvExport = () => {
    downloadCsv(
      "skjr-bookings-ledger.csv",
      [
        "booking_code",
        "source",
        "guest_name",
        "guest_phone",
        "check_in",
        "check_out",
        "guests_count",
        "meal_plan",
        "quoted_total_inr",
        "status",
        "notes",
      ],
      filtered.map((b) => [
        b.booking_code,
        b.source,
        b.guest_name,
        b.guest_phone,
        b.check_in,
        b.check_out,
        b.guests_count,
        b.meal_plan,
        b.quoted_total_inr,
        b.status,
        b.notes,
      ])
    );
  };

  const handleCsvImport = async () => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) return;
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
          get("booking_code") || `SKJR-IMP-${Date.now().toString().slice(-4)}-${i}`,
        source: "legacy_import",
        room_id: null,
        package_id: null,
        guest_name: name,
        guest_phone: get("guest_phone") || "-",
        guest_email: get("guest_email") || null,
        check_in: get("check_in") || new Date().toISOString().slice(0, 10),
        check_out: get("check_out") || get("check_in") || new Date().toISOString().slice(0, 10),
        guests_count: Number(get("guests_count")) || 2,
        extra_beds: Number(get("extra_beds")) || 0,
        meal_plan: (["EP", "CP", "MAP", "AP"].includes(get("meal_plan"))
          ? get("meal_plan")
          : "CP") as MealPlanCode,
        quoted_total_inr: Number(get("quoted_total_inr")) || 0,
        status: (STATUSES.includes(get("status") as BookingStatus)
          ? get("status")
          : "completed") as BookingStatus,
        notes: get("notes") || "Imported via CSV",
      });
    }

    if (rows.length > 0) {
      await onBulkImport(rows);
    }
    setCsvOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C554C]/60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, guest, phone..."
              className="w-full rounded-lg border border-white/[0.1] bg-[#F3ECE0] py-2 pl-9 pr-3 text-xs text-[#1F2A24] outline-none transition-colors duration-[180ms] focus:border-[#0F766E]"
            />
          </div>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="rounded-lg border border-white/[0.1] bg-[#F3ECE0] px-3 py-2 text-xs text-[#1F2A24] outline-none hover:border-[#0F766E]/50"
          >
            <option value="all">All Sources</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-white/[0.1] bg-[#F3ECE0] px-3 py-2 text-xs text-[#1F2A24] outline-none hover:border-[#0F766E]/50"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCsvOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#704E2A]/28 bg-[#F3ECE0] px-3.5 py-2 text-xs font-medium text-[#1F2A24] transition-all duration-[180ms] hover:border-[#0F766E]/60 hover:bg-[#0F766E]/10 hover:text-[#0F766E]"
          >
            <Upload className="h-3.5 w-3.5" /> Import CSV
          </button>
          <button
            type="button"
            onClick={handleCsvExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#704E2A]/28 bg-[#F3ECE0] px-3.5 py-2 text-xs font-medium text-[#1F2A24] transition-all duration-[180ms] hover:border-[#A16207]/60 hover:bg-[#A16207]/10 hover:text-[#A16207]"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F766E]/50 bg-[#0F766E]/15 px-4 py-2 text-xs font-semibold text-[#0F766E] transition-all duration-[180ms] hover:bg-[#0F766E] hover:text-[#FAF6EF]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Booking
          </button>
        </div>
      </div>

      {/* Dark Ledger Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#704E2A]/20 bg-[#DDD1BC]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#704E2A]/20 bg-[#F3ECE0] text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
            <tr>
              <th className="px-4 py-3.5">Code</th>
              <th className="px-4 py-3.5">Guest</th>
              <th className="px-4 py-3.5">Source</th>
              <th className="px-4 py-3.5">Dates</th>
              <th className="px-4 py-3.5">Plan</th>
              <th className="px-4 py-3.5 text-right">Quoted (₹)</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Edit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#704E2A]/15">
            {filtered.map((b) => (
              <tr key={b.id} className="transition-colors duration-[180ms] hover:bg-[#0F766E]/[0.07]">
                <td className="px-4 py-3.5 font-medium text-[#0F766E] tabular-nums">
                  {b.booking_code}
                </td>
                <td className="px-4 py-3.5">
                  <div className="font-medium text-[#1F2A24]">{b.guest_name}</div>
                  <div className="text-[11px] text-[#5C554C] tabular-nums">{b.guest_phone}</div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="rounded-full border border-white/[0.1] bg-[#1F2A24]/[0.05] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#5C554C]">
                    {b.source}
                  </span>
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap text-[#3E463F] tabular-nums">
                  {b.check_in} → {b.check_out}
                </td>
                <td className="px-4 py-3.5 text-[#3E463F] tabular-nums">
                  {b.meal_plan} · {b.guests_count} pax
                </td>
                <td className="px-4 py-3.5 text-right font-medium text-[#A84332] tabular-nums">
                  ₹{Number(b.quoted_total_inr).toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5">
                  <select
                    value={b.status}
                    onChange={(e) => onUpdateStatus(b.id, e.target.value as BookingStatus)}
                    className="rounded-md border border-[#704E2A]/28 bg-[#F3ECE0] px-2 py-1 text-[11px] text-[#1F2A24] transition-colors duration-[180ms] hover:border-[#0F766E]/60"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => openEdit(b)}
                    className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#0F766E]/15 hover:text-[#0F766E]"
                    aria-label="Edit booking"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-[#5C554C]">
                  No bookings match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A241E]/65 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleFormSubmit}
            className="w-full max-w-xl rounded-2xl dark-glass p-6 text-[#1F2A24] shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl">{editingId ? "Edit Booking" : "New Booking"}</h3>
              <button type="button" onClick={() => setFormOpen(false)} className="text-[#5C554C] hover:text-[#1F2A24]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Booking Code</span>
                <input required value={form.booking_code} onChange={(e) => setForm({ ...form, booking_code: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Source</span>
                <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value as BookingSource })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]">
                  {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Guest Name</span>
                <input required value={form.guest_name} onChange={(e) => setForm({ ...form, guest_name: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Phone</span>
                <input required value={form.guest_phone} onChange={(e) => setForm({ ...form, guest_phone: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Check-in</span>
                <input type="date" required value={form.check_in} onChange={(e) => setForm({ ...form, check_in: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Check-out</span>
                <input type="date" required value={form.check_out} onChange={(e) => setForm({ ...form, check_out: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Room</span>
                <select value={form.room_id || ""} onChange={(e) => setForm({ ...form, room_id: e.target.value || null })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]">
                  <option value="">None</option>
                  {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Package</span>
                <select value={form.package_id || ""} onChange={(e) => setForm({ ...form, package_id: e.target.value || null })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]">
                  <option value="">None</option>
                  {packages.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Meal Plan</span>
                <select value={form.meal_plan} onChange={(e) => setForm({ ...form, meal_plan: e.target.value as MealPlanCode })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]">
                  {(["EP", "CP", "MAP", "AP"] as const).map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Quoted Total (₹)</span>
                <input type="number" min={0} value={form.quoted_total_inr} onChange={(e) => setForm({ ...form, quoted_total_inr: Number(e.target.value) || 0 })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
            </div>

            <textarea rows={2} placeholder="Notes..." value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-xs text-[#1F2A24]" />

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setFormOpen(false)} className="rounded-full border border-[#704E2A]/35 px-5 py-2 text-xs text-[#5C554C] hover:text-[#1F2A24]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#0F766E] px-6 py-2 text-xs font-semibold text-[#FAF6EF]">Save Booking</button>
            </div>
          </form>
        </div>
      )}

      {/* CSV Import Modal */}
      {csvOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A241E]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl dark-glass p-6 text-[#1F2A24] shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl">Import Legacy Bookings (CSV)</h3>
              <button type="button" onClick={() => setCsvOpen(false)} className="text-[#5C554C] hover:text-[#1F2A24]"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-xs text-[#5C554C]">
              Paste CSV rows below (first row must be headers). All imported rows are tagged{" "}
              <code className="text-[#0F766E]">source = legacy_import</code>.
            </p>
            <textarea rows={7} value={csvText} onChange={(e) => setCsvText(e.target.value)} className="w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] p-3 font-mono text-[11px] text-[#3E463F]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCsvOpen(false)} className="rounded-full border border-[#704E2A]/35 px-5 py-2 text-xs text-[#5C554C]">Cancel</button>
              <button type="button" onClick={handleCsvImport} className="rounded-full bg-[#0F766E] px-6 py-2 text-xs font-semibold text-[#FAF6EF]">Import Rows</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
