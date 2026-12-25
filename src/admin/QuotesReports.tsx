import { useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import { DbBooking, DbEnquiry, DbPackage, DbRoom } from "../lib/adminTypes";
import { generateEventQuotationPDF } from "../utils/pdfQuote";
import { downloadCsv } from "./csvUtils";

interface QuotesReportsProps {
  rooms: DbRoom[];
  packages: DbPackage[];
  bookings: DbBooking[];
  enquiries: DbEnquiry[];
}

export default function QuotesReports({
  rooms,
  packages,
  bookings,
  enquiries,
}: QuotesReportsProps) {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [roomId, setRoomId] = useState(rooms[0]?.id || "");
  const [roomsQty, setRoomsQty] = useState(4);
  const [nights, setNights] = useState(1);
  const [packageId, setPackageId] = useState(packages[0]?.id || "");

  const selectedRoom = rooms.find((r) => r.id === roomId) || rooms[0];
  const selectedPkg = packages.find((p) => p.id === packageId) || packages[0];

  const roomSubtotal = (selectedRoom?.base_rate_inr || 0) * roomsQty * nights;
  const pkgSubtotal = selectedPkg?.base_price_inr || 0;
  const totalEstimate = roomSubtotal + pkgSubtotal;

  const exportPDF = () => {
    generateEventQuotationPDF({
      name: guestName || "Valued Guest",
      phone: guestPhone || "-",
      email: "-",
      eventType: selectedPkg?.title || "Custom Stay & Event",
      eventDate: eventDate || "To be confirmed",
      guests: selectedPkg?.min_guests || 2,
      roomsNeeded: roomsQty,
      decorPackage: selectedPkg
        ? `${selectedPkg.title} (₹${pkgSubtotal.toLocaleString("en-IN")})`
        : "None",
      cateringPackage: "Included / As Discussed",
      notes: `Fixed Room Tariff: ${selectedRoom?.name} × ${roomsQty} room(s) × ${nights} night(s) = ₹${roomSubtotal.toLocaleString("en-IN")}. Combined indicative estimate: ₹${totalEstimate.toLocaleString("en-IN")}.`,
    });
  };

  return (
    <div className="space-y-10">
      {/* Clean Fixed-Tariff Quotation Builder */}
      <div className="border border-[#704E2A]/22 bg-[#F5EFE4] p-7 md:p-9 space-y-6">
        <div className="border-b border-[#704E2A]/18 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B21]">
            Simple Fixed Tariffs
          </p>
          <h3 className="mt-1 font-serif text-3xl font-light text-[#1C261F]">
            Quotation Builder
          </h3>
          <p className="mt-1 text-xs text-[#53493E]">
            Prepare a clean, itemized stay &amp; event proposal PDF directly from your fixed room and package rates.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          <label className="block">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
              Guest / Family Name
            </span>
            <input
              placeholder="e.g. Sharma Family"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] outline-none focus:border-[#9E3B2B]"
            />
          </label>
          <label className="block">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
              Phone / WhatsApp
            </span>
            <input
              placeholder="+91"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
              className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] tabular-nums outline-none focus:border-[#9E3B2B]"
            />
          </label>
          <label className="block">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
              Preferred Date
            </span>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] tabular-nums outline-none focus:border-[#9E3B2B]"
            />
          </label>
          <label className="block">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
              Room Category
            </span>
            <select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] outline-none focus:border-[#9E3B2B]"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} (₹{r.base_rate_inr.toLocaleString("en-IN")}/night)
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                Rooms
              </span>
              <input
                type="number"
                min={0}
                max={40}
                value={roomsQty}
                onChange={(e) => setRoomsQty(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] tabular-nums outline-none focus:border-[#9E3B2B]"
              />
            </label>
            <label className="block">
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
                Nights
              </span>
              <input
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={(e) => setNights(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] tabular-nums outline-none focus:border-[#9E3B2B]"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#53493E]">
              Event Package
            </span>
            <select
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              className="mt-1.5 w-full border-b border-[#704E2A]/30 bg-transparent px-1 py-2 text-sm text-[#1C261F] outline-none focus:border-[#9E3B2B]"
            >
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} (₹{p.base_price_inr.toLocaleString("en-IN")})
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Itemized Summary Ledger */}
        <div className="border-y border-[#704E2A]/20 py-5 space-y-2.5 text-sm">
          <div className="flex items-baseline justify-between gap-2 text-[#53493E]">
            <span>
              {selectedRoom?.name} × {roomsQty} room{roomsQty !== 1 ? "s" : ""} × {nights} night
              {nights !== 1 ? "s" : ""}
            </span>
            <span className="flex-1 border-b border-dotted border-[#704E2A]/30 mb-1" />
            <span className="font-serif text-lg text-[#1C261F] tabular-nums">
              ₹{roomSubtotal.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2 text-[#53493E]">
            <span>{selectedPkg?.title}</span>
            <span className="flex-1 border-b border-dotted border-[#704E2A]/30 mb-1" />
            <span className="font-serif text-lg text-[#1C261F] tabular-nums">
              ₹{pkgSubtotal.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-3 text-[#1C261F]">
            <span className="text-xs font-semibold uppercase tracking-[0.22em]">
              Total Estimate
            </span>
            <span className="font-serif text-3xl text-[#9E3B2B] tabular-nums">
              ₹{totalEstimate.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportPDF}
            className="inline-flex items-center gap-2 bg-[#9E3B2B] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#7E2D20]"
          >
            <Download className="h-4 w-4" /> Download Branded PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-[#704E2A]/35 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C261F] transition-colors hover:border-[#9E3B2B] hover:text-[#9E3B2B]"
          >
            <Printer className="h-4 w-4" /> Print Summary
          </button>
        </div>
      </div>

      {/* CSV Exports */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex items-center justify-between border border-[#704E2A]/22 bg-[#F5EFE4] p-6 transition-colors hover:border-[#0F766E]/60">
          <div>
            <h4 className="font-serif text-2xl font-light text-[#1C261F]">Bookings Report</h4>
            <p className="text-xs text-[#53493E] tabular-nums">{bookings.length} total records</p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsv(
                "skjr-bookings-report.csv",
                ["code", "source", "guest_name", "phone", "check_in", "check_out", "quoted_total_inr", "status"],
                bookings.map((b) => [
                  b.booking_code,
                  b.source,
                  b.guest_name,
                  b.guest_phone,
                  b.check_in,
                  b.check_out,
                  b.quoted_total_inr,
                  b.status,
                ])
              )
            }
            className="inline-flex items-center gap-1.5 border border-[#0F766E]/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F766E] transition-colors hover:bg-[#0F766E] hover:text-[#FAF6EF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>

        <div className="flex items-center justify-between border border-[#704E2A]/22 bg-[#F5EFE4] p-6 transition-colors hover:border-[#0369A1]/60">
          <div>
            <h4 className="font-serif text-2xl font-light text-[#1C261F]">Enquiries Report</h4>
            <p className="text-xs text-[#53493E] tabular-nums">{enquiries.length} total enquiries</p>
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsv(
                "skjr-enquiries-report.csv",
                ["type", "name", "phone", "preferred_date", "guests", "status", "assigned_quote_inr"],
                enquiries.map((e) => [
                  e.enquiry_type,
                  e.name,
                  e.phone,
                  e.preferred_date,
                  e.guest_estimate,
                  e.status,
                  e.assigned_quote_inr,
                ])
              )
            }
            className="inline-flex items-center gap-1.5 border border-[#0369A1]/50 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0369A1] transition-colors hover:bg-[#0369A1] hover:text-[#FAF6EF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}
