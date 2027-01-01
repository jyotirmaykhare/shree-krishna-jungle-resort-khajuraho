import type {
  BookingSource,
  BookingStatus,
  DbBooking,
  DbEnquiry,
  DbRoom,
  EnquiryStatus,
  EnquiryType,
  MealPlanCode,
} from "../lib/adminTypes";

export type PillTone = "amber" | "forest" | "stone" | "terracotta";

export interface StatusMeta {
  label: string;
  tone: PillTone;
  group: "needs_reply" | "confirmed" | "completed" | "cancelled";
}

export const BOOKING_STATUS_META: Record<BookingStatus, StatusMeta> = {
  inquiry: { label: "Needs Reply", tone: "amber", group: "needs_reply" },
  tentative: { label: "On Hold", tone: "amber", group: "needs_reply" },
  confirmed: { label: "Confirmed Stay", tone: "forest", group: "confirmed" },
  checked_in: { label: "Checked In", tone: "forest", group: "confirmed" },
  completed: { label: "Completed", tone: "stone", group: "completed" },
  cancelled: { label: "Cancelled", tone: "terracotta", group: "cancelled" },
};

export const ENQUIRY_STATUS_META: Record<EnquiryStatus, StatusMeta> = {
  new: { label: "Needs Reply", tone: "amber", group: "needs_reply" },
  quoted: { label: "Quote Sent", tone: "amber", group: "needs_reply" },
  follow_up: { label: "Follow Up", tone: "amber", group: "needs_reply" },
  converted: { label: "Confirmed Stay", tone: "forest", group: "confirmed" },
  closed: { label: "Closed", tone: "stone", group: "completed" },
};

export const BOOKING_SOURCE_LABELS: Record<BookingSource, string> = {
  website: "Website",
  whatsapp: "WhatsApp",
  phone: "Phone Call",
  walkin: "Walk-In",
  ota: "Travel Site",
  legacy_import: "Past Register",
};

export const ENQUIRY_TYPE_LABELS: Record<EnquiryType, string> = {
  room: "Room Stay",
  wedding: "Wedding",
  event: "Event",
  festival: "Seasonal",
  general: "General",
};

export const MEAL_PLAN_LABELS: Record<MealPlanCode, string> = {
  EP: "Room Only",
  CP: "Breakfast Included",
  MAP: "Breakfast & Dinner",
  AP: "All Meals",
};

export const MEAL_PLAN_SHORT: Record<MealPlanCode, string> = {
  EP: "Room Only",
  CP: "With Breakfast",
  MAP: "Half Board",
  AP: "All Meals",
};

export function formatINR(amount: number | null | undefined): string {
  if (amount == null || Number.isNaN(Number(amount))) return "—";
  return `₹${Math.round(Number(amount)).toLocaleString("en-IN")}`;
}

export function formatShortDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "Flexible";
  const parsed = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDayMonth(dateStr: string | null | undefined): string {
  if (!dateStr) return "Flexible";
  const parsed = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function formatReceivedTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const diffDays = Math.round((startOfToday - startOfDate) / 86400000);

  const time = date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).toUpperCase();

  if (diffDays === 0) return `Today, ${time}`;
  if (diffDays === 1) return `Yesterday, ${time}`;

  const dayMonth = date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
  return `${dayMonth}, ${time}`;
}

export function calcNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`).getTime();
  const end = new Date(`${checkOut}T00:00:00`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
  return Math.max(1, Math.round((end - start) / 86400000));
}

export function shortRef(idOrCode: string | null | undefined): string {
  if (!idOrCode) return "Ref #—";
  const cleaned = idOrCode.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  const tail = cleaned.slice(-4) || "0000";
  return `Ref #${tail}`;
}

export function normalizeIndianPhone(raw: string | null | undefined): string {
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits.slice(-10);
}

export function formatPhoneDisplay(raw: string | null | undefined): string {
  if (!raw || raw.trim() === "-" || raw.trim() === "") return "—";
  const local = normalizeIndianPhone(raw);
  if (local.length === 10) {
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return raw.trim();
}

export function buildGuestTelUrl(phone: string | null | undefined): string {
  const local = normalizeIndianPhone(phone);
  if (local.length === 10) return `tel:+91${local}`;
  const cleaned = (phone || "").replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "#";
}

export function buildGuestWhatsAppUrl(
  phone: string | null | undefined,
  guestName: string,
  extraLine?: string
): string {
  const local = normalizeIndianPhone(phone);
  const waTarget = local.length === 10 ? `91${local}` : (phone || "").replace(/\D/g, "");
  const messageLines = [
    `Namaste ${guestName || "Guest"}, thank you for reaching out to Shree Krishna Jungle Resort, Khajuraho. We received your enquiry and would be happy to assist you.`,
    extraLine?.trim() || "",
  ].filter(Boolean);
  const encoded = encodeURIComponent(messageLines.join("\n\n"));
  if (!waTarget) return `https://wa.me/?text=${encoded}`;
  return `https://wa.me/${waTarget}?text=${encoded}`;
}

export function getRoomName(roomId: string | null, rooms: DbRoom[]): string {
  if (!roomId) return "—";
  const found = rooms.find((r) => r.id === roomId);
  if (found) return found.name;
  // Clean fallback for historical demo IDs
  const readable = roomId
    .replace(/^room-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
  return readable || "—";
}

export function getTimeOfDayGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export function getBookingFolioMessage(booking: DbBooking, roomName: string): string {
  const nights = calcNights(booking.check_in, booking.check_out);
  const parts = [
    `Dates: ${formatDayMonth(booking.check_in)} to ${formatDayMonth(booking.check_out)} (${nights} ${nights === 1 ? "night" : "nights"})`,
    roomName !== "—" ? `Room: ${roomName}` : "",
    booking.quoted_total_inr > 0
      ? `Tariff estimate: ${formatINR(booking.quoted_total_inr)}`
      : "",
  ].filter(Boolean);
  return parts.join(" · ");
}

export function getEnquiryFolioMessage(enq: DbEnquiry): string {
  const parts = [
    `Regarding your ${ENQUIRY_TYPE_LABELS[enq.enquiry_type].toLowerCase()} request`,
    enq.preferred_date ? `for ${formatShortDate(enq.preferred_date)}` : "",
    `(${enq.guest_estimate} ${enq.guest_estimate === 1 ? "guest" : "guests"})`,
  ].filter(Boolean);
  const quoteLine =
    enq.assigned_quote_inr && enq.assigned_quote_inr > 0
      ? `Indicative estimate: ${formatINR(enq.assigned_quote_inr)}.`
      : "";
  return [parts.join(" ") + ".", quoteLine].filter(Boolean).join(" ");
}
