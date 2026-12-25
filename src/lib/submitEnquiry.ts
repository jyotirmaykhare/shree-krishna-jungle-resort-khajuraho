import { EnquiryType } from "./adminTypes";
import { isSupabaseConfigured, supabase } from "./supabase";

export interface PublicEnquiryPayload {
  enquiry_type: EnquiryType;
  name?: string;
  phone?: string;
  email?: string;
  preferred_date?: string;
  guest_estimate?: number;
  message?: string;
  assigned_quote_inr?: number | null;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Silently persists public website inquiries to Supabase `enquiries` so every
 * WhatsApp/PDF inquiry appears inside `/admin` -> Enquiries Pipeline.
 * Never throws or blocks the guest's WhatsApp/PDF action.
 */
export async function submitPublicEnquiry(payload: PublicEnquiryPayload): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;

  try {
    const cleanDate =
      payload.preferred_date && ISO_DATE_RE.test(payload.preferred_date)
        ? payload.preferred_date
        : null;
    const guestCount = Math.max(1, Math.round(Number(payload.guest_estimate) || 2));
    const quoteAmount =
      typeof payload.assigned_quote_inr === "number" &&
      Number.isFinite(payload.assigned_quote_inr) &&
      payload.assigned_quote_inr >= 0
        ? Math.round(payload.assigned_quote_inr)
        : null;

    await supabase.from("enquiries").insert({
      enquiry_type: payload.enquiry_type,
      name: (payload.name || "").trim() || "Website Guest",
      phone: (payload.phone || "").trim() || "Via WhatsApp",
      email: (payload.email || "").trim() || null,
      preferred_date: cleanDate,
      guest_estimate: guestCount,
      message: (payload.message || "").trim() || null,
      status: "new",
      assigned_quote_inr: quoteAmount,
    });
  } catch {
    // Non-blocking: WhatsApp / PDF handoff always proceeds even if network fails
  }
}
