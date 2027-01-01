import { useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import type { DbBooking, DbEnquiry, DbPackage, DbRoom } from "../lib/adminTypes";
import { generateEventQuotationPDF } from "../utils/pdfQuote";
import { downloadCsv } from "./csvUtils";
import {
  BOOKING_SOURCE_LABELS,
  BOOKING_STATUS_META,
  ENQUIRY_STATUS_META,
  ENQUIRY_TYPE_LABELS,
  formatINR,
} from "./frontDeskFormat";

interface QuotesReportsProps {
  rooms: DbRoom[];
  packages: DbPackage[];
  bookings: DbBooking[];
  enquiries: DbEnquiry[];
  onNotify: (message: string, tone?: "success" | "error") => void;
}

export default function QuotesReports({
  rooms,
  packages,
  bookings,
  enquiries,
  onNotify,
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
      phone: guestPhone || "—",
      email: "—",
      eventType: selectedPkg?.title || "Custom Stay & Event",
      eventDate: eventDate || "To be confirmed",
      guests: selectedPkg?.min_guests || 2,
      roomsNeeded: roomsQty,
      decorPackage: selectedPkg
        ? `${selectedPkg.title} (${formatINR(pkgSubtotal)})`
        : "None",
      cateringPackage: "Included / As Discussed",
      notes: `Fixed Room Tariff: ${selectedRoom?.name} × ${roomsQty} room(s) × ${nights} night(s) = ${formatINR(roomSubtotal)}. Combined estimate: ${formatINR(totalEstimate)}.`,
    });
    onNotify("Guest proposal PDF downloaded");
  };

  const handleBookingsDownload = () => {
    downloadCsv(
      "shree-krishna-bookings-summary.csv",
      ["Reference", "Booked Via", "Guest Name", "Phone", "Check In", "Check Out", "Amount (INR)", "Status"],
      bookings.map((b) => [
        b.booking_code,
        BOOKING_SOURCE_LABELS[b.source],
        b.guest_name,
        b.guest_phone,
        b.check_in,
        b.check_out,
        b.quoted_total_inr,
        BOOKING_STATUS_META[b.status].label,
      ])
    );
    onNotify("Bookings spreadsheet downloaded");
  };

  const handleEnquiriesDownload = () => {
    downloadCsv(
      "shree-krishna-enquiries-summary.csv",
      ["Request Type", "Guest Name", "Phone", "Preferred Date", "Guests", "Status", "Estimate (INR)"],
      enquiries.map((e) => [
        ENQUIRY_TYPE_LABELS[e.enquiry_type],
        e.name,
        e.phone,
        e.preferred_date,
        e.guest_estimate,
        ENQUIRY_STATUS_META[e.status].label,
        e.assigned_quote_inr,
      ])
    );
    onNotify("Enquiries spreadsheet downloaded");
  };

  return (
    <div className="space-y-6">
      {/* Guest Proposal Builder */}
      <div className="space-y-6 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-5 shadow-[0_2px_14px_rgba(27,67,50,0.04)] sm:p-7">
        <div className="border-b border-[#EFEAE0] pb-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E6A28]">
            Guest Proposals
          </p>
          <h3 className="mt-1 font-serif text-3xl font-medium text-[#1B4332]">
            Create a Stay &amp; Event Quote
          </h3>
          <p className="mt-1 text-sm text-[#6E6A61]">
            Prepare a clean printed or PDF estimate for families using your fixed room and lawn rates.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block">
            <span className="text-[11px] font-medium text-[#6E6A61]">
              Guest or Family Name
            </span>
            <input
              placeholder="e.g. Sharma Family"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-[#6E6A61]">
              Phone / WhatsApp
            </span>
            <input
              placeholder="+91"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-[#6E6A61]">
              Preferred Date
            </span>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-medium text-[#6E6A61]">
              Room Category
            </span>
            <select
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({formatINR(r.base_rate_inr)}/night)
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[11px] font-medium text-[#6E6A61]">Rooms</span>
              <input
                type="number"
                min={0}
                max={40}
                value={roomsQty}
                onChange={(e) => setRoomsQty(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-medium text-[#6E6A61]">Nights</span>
              <input
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={(e) => setNights(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-[11px] font-medium text-[#6E6A61]">
              Event Package
            </span>
            <select
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
            >
              {packages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({formatINR(p.base_price_inr)})
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Summary Ledger */}
        <div className="space-y-3 rounded-2xl border border-[#EFEAE0] bg-[#FAF8F4] p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3 text-sm text-[#2C2A26]">
            <span className="text-[#6E6A61]">
              {selectedRoom?.name} × {roomsQty} room{roomsQty !== 1 ? "s" : ""} × {nights} night
              {nights !== 1 ? "s" : ""}
            </span>
            <span className="shrink-0 font-medium tabular-nums">
              {formatINR(roomSubtotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3 text-sm text-[#2C2A26]">
            <span className="text-[#6E6A61]">{selectedPkg?.title}</span>
            <span className="shrink-0 font-medium tabular-nums">
              {formatINR(pkgSubtotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between border-t border-[#E7E1D5] pt-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6A61]">
              Estimated Total
            </span>
            <span className="font-serif text-3xl font-medium text-[#1B4332] tabular-nums">
              {formatINR(totalEstimate)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={exportPDF}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
          >
            <Download className="h-4 w-4" /> Download PDF Proposal
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E7E1D5] bg-[#FAF8F4] px-6 text-sm font-medium text-[#2C2A26] transition-colors hover:border-[#B5904B] hover:text-[#1B4332]"
          >
            <Printer className="h-4 w-4" /> Print Summary
          </button>
        </div>
      </div>

      {/* Spreadsheet Downloads */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-5 shadow-[0_2px_14px_rgba(27,67,50,0.04)] sm:flex-row sm:items-center">
          <div>
            <h4 className="font-serif text-2xl font-medium text-[#1B4332]">
              Room Bookings Sheet
            </h4>
            <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
              {bookings.length} {bookings.length === 1 ? "stay" : "stays"} saved
            </p>
          </div>
          <button
            type="button"
            onClick={handleBookingsDownload}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#C3DFCF] bg-[#ECF5F0] px-4 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FFFFFF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Download Sheet
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-5 shadow-[0_2px_14px_rgba(27,67,50,0.04)] sm:flex-row sm:items-center">
          <div>
            <h4 className="font-serif text-2xl font-medium text-[#1B4332]">
              Guest Enquiries Sheet
            </h4>
            <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
              {enquiries.length} {enquiries.length === 1 ? "enquiry" : "enquiries"} saved
            </p>
          </div>
          <button
            type="button"
            onClick={handleEnquiriesDownload}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-[#C3DFCF] bg-[#ECF5F0] px-4 text-xs font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FFFFFF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Download Sheet
          </button>
        </div>
      </div>
    </div>
  );
}
