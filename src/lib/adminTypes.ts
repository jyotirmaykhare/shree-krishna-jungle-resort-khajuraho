export type MealPlanCode = "EP" | "CP" | "MAP" | "AP";

export type PackageCategory =
  | "wedding"
  | "reception"
  | "birthday"
  | "anniversary"
  | "corporate"
  | "festival";

export type PricingTargetType = "room" | "package";
export type AdjustmentType = "multiplier" | "flat_add" | "override_price";

export type BookingSource =
  | "website"
  | "whatsapp"
  | "phone"
  | "walkin"
  | "ota"
  | "legacy_import";

export type BookingStatus =
  | "inquiry"
  | "tentative"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export type EnquiryType = "room" | "wedding" | "event" | "festival" | "general";
export type EnquiryStatus = "new" | "quoted" | "follow_up" | "converted" | "closed";
export type StaffRole = "admin" | "developer";

export interface DbStaffMember {
  id: string;
  email: string;
  phone: string;
  role: StaffRole;
  is_active: boolean;
  created_at?: string;
}

export interface DbRoom {
  id: string;
  slug: string;
  name: string;
  max_guests: number;
  base_rate_inr: number;
  extra_bed_inr: number;
  meal_plans: Record<MealPlanCode, number>;
  total_units: number;
  is_active: boolean;
  updated_at?: string;
}

export interface DbPackage {
  id: string;
  category: PackageCategory;
  title: string;
  venue_name: string;
  min_guests: number;
  max_guests: number;
  base_price_inr: number;
  inclusions: string[];
  is_active: boolean;
  updated_at?: string;
}

export interface DbPricingRule {
  id: string;
  target_type: PricingTargetType;
  target_id: string | null;
  rule_name: string;
  start_date: string;
  end_date: string;
  days_of_week: number[]; // 0=Sun..6=Sat
  adjustment_type: AdjustmentType;
  adjustment_value: number;
  priority: number;
  is_active: boolean;
}

export interface DbBooking {
  id: string;
  booking_code: string;
  source: BookingSource;
  room_id: string | null;
  package_id: string | null;
  guest_name: string;
  guest_phone: string;
  guest_email: string | null;
  check_in: string;
  check_out: string;
  guests_count: number;
  extra_beds: number;
  meal_plan: MealPlanCode;
  quoted_total_inr: number;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
}

export interface DbEnquiry {
  id: string;
  enquiry_type: EnquiryType;
  name: string;
  phone: string;
  email: string | null;
  preferred_date: string | null;
  guest_estimate: number;
  message: string | null;
  status: EnquiryStatus;
  assigned_quote_inr: number | null;
  created_at: string;
}
