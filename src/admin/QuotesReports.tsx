import { useMemo, useState } from "react";
import { Download, FileSpreadsheet, Printer } from "lucide-react";
import { DbBooking, DbEnquiry, DbPackage, DbPricingRule, DbRoom } from "../lib/adminTypes";
import { resolveEffectivePrice } from "../lib/pricingEngine";
import { generateEventQuotationPDF } from "../utils/pdfQuote";
import { downloadCsv } from "./csvUtils";

interface QuotesReportsProps {
  rooms: DbRoom[];
  packages: DbPackage[];
  rules: DbPricingRule[];
  bookings: DbBooking[];
  enquiries: DbEnquiry[];
}

export default function QuotesReports({
  rooms,
  packages,
  rules,
  bookings,
  enquiries,
}: QuotesReportsProps) {
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [eventDate, setEventDate] = useState("2026-12-28");
  const [roomId, setRoomId] = useState(rooms[0]?.id || "");
  const [roomsQty, setRoomsQty] = useState(4);
  const [packageId, setPackageId] = useState(packages[0]?.id || "");

  const selectedRoom = rooms.find((r) => r.id === roomId) || rooms[0];
  const selectedPkg = packages.find((p) => p.id === packageId) || packages[0];

  const roomQuote = useMemo(() => {
    if (!selectedRoom) return null;
    return resolveEffectivePrice({
      basePrice: selectedRoom.base_rate_inr,
      targetType: "room",
      targetId: selectedRoom.id,
      date: eventDate,
      rules,
    });
  }, [selectedRoom, eventDate, rules]);

  const pkgQuote = useMemo(() => {
    if (!selectedPkg) return null;
    return resolveEffectivePrice({
      basePrice: selectedPkg.base_price_inr,
      targetType: "package",
      targetId: selectedPkg.id,
      date: eventDate,
      rules,
    });
  }, [selectedPkg, eventDate, rules]);

  const totalEstimate =
    (roomQuote ? roomQuote.effectivePrice * roomsQty : 0) +
    (pkgQuote ? pkgQuote.effectivePrice : 0);

  const exportPDF = () => {
    generateEventQuotationPDF({
      name: guestName || "Valued Guest",
      phone: guestPhone || "-",
      email: "-",
      eventType: selectedPkg?.title || "Custom Stay & Event",
      eventDate,
      guests: selectedPkg?.min_guests || 2,
      roomsNeeded: roomsQty,
      decorPackage: selectedPkg ? `${selectedPkg.title} (₹${pkgQuote?.effectivePrice.toLocaleString("en-IN")})` : "None",
      cateringPackage: "Included / Custom",
      notes: `Dynamic Room Rate: ${selectedRoom?.name} × ${roomsQty} = ₹${((roomQuote?.effectivePrice || 0) * roomsQty).toLocaleString("en-IN")}. Combined indicative estimate: ₹${totalEstimate.toLocaleString("en-IN")}.`,
    });
  };

  return (
    <div className="space-y-8">
      {/* Dynamic Quote Builder */}
      <div className="rounded-2xl border border-[#A16207]/30 bg-[#F3ECE0] p-6 space-y-5">
        <div>
          <h3 className="font-serif text-3xl text-[#1F2A24]">Dynamic Quote Builder</h3>
          <p className="text-xs text-[#5C554C]">
            Automatically applies active pricing rules for your selected date.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          <input
            placeholder="Guest / Family Name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24] outline-none focus:border-[#A16207]"
          />
          <input
            placeholder="Phone / WhatsApp"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24] tabular-nums outline-none focus:border-[#A16207]"
          />
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24] tabular-nums outline-none focus:border-[#A16207]"
          />
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24]"
          >
            {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <input
            type="number"
            min={0}
            max={40}
            value={roomsQty}
            onChange={(e) => setRoomsQty(Math.max(0, Number(e.target.value) || 0))}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24] tabular-nums"
          />
          <select
            value={packageId}
            onChange={(e) => setPackageId(e.target.value)}
            className="rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2.5 text-[#1F2A24]"
          >
            {packages.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
          </select>
        </div>

        <div className="rounded-xl border border-[#704E2A]/20 bg-[#DDD1BC] p-4 space-y-2 text-xs">
          <div className="flex justify-between text-[#3E463F]">
            <span>
              {selectedRoom?.name} × {roomsQty}{" "}
              {roomQuote?.appliedRule && (
                <em className="text-[#BE123C]">({roomQuote.appliedRule.rule_name})</em>
              )}
            </span>
            <strong className="tabular-nums text-[#1F2A24]">
              ₹{((roomQuote?.effectivePrice || 0) * roomsQty).toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between text-[#3E463F]">
            <span>
              {selectedPkg?.title}{" "}
              {pkgQuote?.appliedRule && (
                <em className="text-[#BE123C]">({pkgQuote.appliedRule.rule_name})</em>
              )}
            </span>
            <strong className="tabular-nums text-[#1F2A24]">
              ₹{(pkgQuote?.effectivePrice || 0).toLocaleString("en-IN")}
            </strong>
          </div>
          <div className="flex justify-between border-t border-[#704E2A]/20 pt-2.5 text-base font-medium text-[#1F2A24]">
            <span>Combined Estimate</span>
            <span className="font-serif text-3xl text-[#A16207] tabular-nums">
              ₹{totalEstimate.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportPDF}
            className="inline-flex items-center gap-2 rounded-full border border-[#A16207]/60 bg-[#A16207]/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A16207] transition-all duration-[180ms] hover:bg-[#A16207] hover:text-[#FAF6EF]"
          >
            <Download className="h-4 w-4" /> Download Branded PDF
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-[#704E2A]/35 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#3E463F] transition-all duration-[180ms] hover:border-[#A16207] hover:text-[#A16207]"
          >
            <Printer className="h-4 w-4" /> Print View
          </button>
        </div>
      </div>

      {/* CSV Reports */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-6 flex items-center justify-between transition-all duration-[180ms] hover:border-[#0F766E]/50">
          <div>
            <h4 className="font-serif text-2xl text-[#1F2A24]">Bookings Report</h4>
            <p className="text-xs text-[#5C554C] tabular-nums">{bookings.length} total records</p>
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
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0F766E]/50 bg-[#0F766E]/15 px-5 py-2 text-xs font-medium text-[#0F766E] transition-all duration-[180ms] hover:bg-[#0F766E] hover:text-[#FAF6EF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>

        <div className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-6 flex items-center justify-between transition-all duration-[180ms] hover:border-[#0369A1]/50">
          <div>
            <h4 className="font-serif text-2xl text-[#1F2A24]">Enquiries Report</h4>
            <p className="text-xs text-[#5C554C] tabular-nums">{enquiries.length} total enquiries</p>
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
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0369A1]/50 bg-[#0369A1]/15 px-5 py-2 text-xs font-medium text-[#0369A1] transition-all duration-[180ms] hover:bg-[#0369A1] hover:text-[#FAF6EF]"
          >
            <FileSpreadsheet className="h-4 w-4" /> Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}
