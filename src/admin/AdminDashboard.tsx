import { useCallback, useEffect, useRef, useState } from "react";
import { UserButton } from "@clerk/react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import SEO from "../components/SEO";
import BookingsLedger from "./BookingsLedger";
import EnquiriesPipeline from "./EnquiriesPipeline";
import RoomsPackagesCMS from "./RoomsPackagesCMS";
import QuotesReports from "./QuotesReports";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import type {
  BookingStatus,
  DbBooking,
  DbEnquiry,
  DbPackage,
  DbRoom,
} from "../lib/adminTypes";
import {
  DEMO_BOOKINGS,
  DEMO_ENQUIRIES,
  DEMO_PACKAGES,
  DEMO_ROOMS,
} from "../lib/demoData";
import {
  BOOKING_STATUS_META,
  ENQUIRY_STATUS_META,
  getTimeOfDayGreeting,
} from "./frontDeskFormat";
import { FrontDeskSkeleton, ToastBanner } from "./frontDeskUi";

type AdminTab = "bookings" | "enquiries" | "rooms" | "reports";
type BookingQuickFilter = "all" | "needs_reply" | "confirmed" | "completed" | "cancelled";
type EnquiryQuickFilter = "all" | "needs_reply" | "confirmed" | "closed";
type EnquiryKindFilter = "all" | "room" | "wedding_event" | "wedding" | "event" | "festival" | "general";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("bookings");
  const [rooms, setRooms] = useState<DbRoom[]>(DEMO_ROOMS);
  const [packages, setPackages] = useState<DbPackage[]>(DEMO_PACKAGES);
  const [bookings, setBookings] = useState<DbBooking[]>(DEMO_BOOKINGS);
  const [enquiries, setEnquiries] = useState<DbEnquiry[]>(DEMO_ENQUIRIES);

  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured && Boolean(supabase));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [usingLocalPreview, setUsingLocalPreview] = useState<boolean>(
    !(isSupabaseConfigured && Boolean(supabase))
  );

  const [bookingFilter, setBookingFilter] = useState<BookingQuickFilter>("all");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<EnquiryQuickFilter>("all");
  const [enquiryKindFilter, setEnquiryKindFilter] = useState<EnquiryKindFilter>("all");
  const [activeKpi, setActiveKpi] = useState<string | null>(null);

  const [toast, setToast] = useState<{ message: string; tone: "success" | "error" } | null>(null);
  const listSectionRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string, tone: "success" | "error" = "success") => {
    setToast({ message, tone });
  }, []);

  const fetchAll = useCallback(async (isManualRefresh = false) => {
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      setIsRefreshing(false);
      return;
    }

    if (isManualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setLoadError(null);

    try {
      const [p, b, e] = await Promise.all([
        supabase.from("packages").select("*").order("category"),
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
      ]);

      if (p.error || b.error || e.error) {
        setUsingLocalPreview(true);
        setLoadError("Couldn't load live bookings right now. Showing saved fallback entries.");
      } else {
        // Room tariffs are hardcoded via DEMO_ROOMS across the site to preserve approved pricing.
        if (p.data && p.data.length > 0) setPackages(p.data as DbPackage[]);

        const hasLiveBookings = Boolean(b.data && b.data.length > 0);
        const hasLiveEnquiries = Boolean(e.data && e.data.length > 0);
        if (hasLiveBookings) setBookings(b.data as DbBooking[]);
        if (hasLiveEnquiries) setEnquiries(e.data as DbEnquiry[]);

        setUsingLocalPreview(!hasLiveBookings && !hasLiveEnquiries);
        if (isManualRefresh) {
          showToast(
            hasLiveBookings || hasLiveEnquiries
              ? "Front Desk is up to date"
              : "Showing saved sample entries right now"
          );
        }
      }
    } catch {
      setUsingLocalPreview(true);
      setLoadError("Couldn't load live bookings right now. Showing saved fallback entries.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [showToast]);

  useEffect(() => {
    void fetchAll(false);
  }, [fetchAll]);

  const scrollToList = () => {
    window.setTimeout(() => {
      listSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const saveBooking = async (
    payload: Omit<DbBooking, "id" | "created_at">,
    existingId?: string
  ) => {
    let savedRemotely = false;
    let remoteError = false;
    if (supabase) {
      try {
        if (existingId && !existingId.startsWith("bk-") && !existingId.startsWith("local-") && !existingId.startsWith("imp-")) {
          const { data, error } = await supabase
            .from("bookings")
            .update(payload)
            .eq("id", existingId)
            .select()
            .single();
          if (data && !error) {
            setBookings((prev) => prev.map((b) => (b.id === existingId ? (data as DbBooking) : b)));
            savedRemotely = true;
          } else {
            remoteError = true;
          }
        } else if (!existingId) {
          const { data, error } = await supabase.from("bookings").insert(payload).select().single();
          if (data && !error) {
            setBookings((prev) => [data as DbBooking, ...prev]);
            savedRemotely = true;
          } else {
            remoteError = true;
          }
        }
      } catch {
        remoteError = true;
      }
    }

    if (savedRemotely) {
      showToast(
        existingId
          ? `Booking updated for ${payload.guest_name}`
          : `Booking added for ${payload.guest_name}`
      );
      return;
    }

    if (existingId) {
      setBookings((prev) => prev.map((b) => (b.id === existingId ? { ...b, ...payload } : b)));
    } else {
      setBookings((prev) => [
        { ...payload, id: `local-${Date.now()}`, created_at: new Date().toISOString() },
        ...prev,
      ]);
    }
    showToast(
      remoteError
        ? `Updated ${payload.guest_name} for this session only`
        : existingId
          ? `Booking updated for ${payload.guest_name}`
          : `Booking added for ${payload.guest_name}`,
      remoteError ? "error" : "success"
    );
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    const target = bookings.find((b) => b.id === id);
    const previous = bookings;
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));

    if (supabase && !id.startsWith("bk-") && !id.startsWith("local-") && !id.startsWith("imp-")) {
      const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
      if (error) {
        setBookings(previous);
        showToast("Couldn't update that stay. Please try again.", "error");
        return;
      }
    }

    const label = BOOKING_STATUS_META[status].label;
    if (status === "confirmed" && target) {
      showToast(`Booking confirmed for ${target.guest_name}`);
    } else if (target) {
      showToast(`${target.guest_name} marked as ${label}`);
    } else {
      showToast(`Marked as ${label}`);
    }
  };

  const bulkImportBookings = async (rows: Omit<DbBooking, "id" | "created_at">[]) => {
    if (supabase) {
      const { data, error } = await supabase.from("bookings").insert(rows).select();
      if (data && !error) {
        setBookings((prev) => [...(data as DbBooking[]), ...prev]);
        showToast(`Added ${data.length} past register ${data.length === 1 ? "stay" : "stays"}`);
        return;
      }
    }
    const created: DbBooking[] = rows.map((r, idx) => ({
      ...r,
      id: `imp-${Date.now()}-${idx}`,
      created_at: new Date().toISOString(),
    }));
    setBookings((prev) => [...created, ...prev]);
    showToast(
      `Added ${created.length} past register ${created.length === 1 ? "stay" : "stays"} for this session`
    );
  };

  const updateEnquiry = async (
    id: string,
    patch: Partial<Pick<DbEnquiry, "status" | "assigned_quote_inr">>
  ) => {
    const target = enquiries.find((e) => e.id === id);
    const previous = enquiries;
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

    if (supabase && !id.startsWith("enq-")) {
      const { error } = await supabase.from("enquiries").update(patch).eq("id", id);
      if (error) {
        setEnquiries(previous);
        showToast("Couldn't update that enquiry. Please try again.", "error");
        return;
      }
    }

    if (patch.status) {
      const label = ENQUIRY_STATUS_META[patch.status].label;
      if (patch.status === "converted" && target) {
        showToast(`Confirmed stay for ${target.name}`);
      } else if (patch.status === "quoted" && target) {
        showToast(`Quote recorded for ${target.name}`);
      } else if (patch.status === "follow_up") {
        showToast("Marked for follow up");
      } else {
        showToast(`Marked as ${label}`);
      }
    } else if (patch.assigned_quote_inr !== undefined) {
      showToast(target ? `Estimate saved for ${target.name}` : "Estimate saved");
    }
  };

  const saveRoom = async (payload: Omit<DbRoom, "id">, existingId?: string) => {
    let remoteError = false;
    if (supabase && existingId && !existingId.startsWith("room-")) {
      const { data, error } = await supabase
        .from("rooms")
        .update(payload)
        .eq("id", existingId)
        .select()
        .single();
      if (data && !error) {
        setRooms((prev) => prev.map((r) => (r.id === existingId ? (data as DbRoom) : r)));
        showToast(`Changes saved for ${payload.name}`);
        return;
      }
      remoteError = Boolean(error);
    } else if (supabase && !existingId) {
      const { data, error } = await supabase.from("rooms").insert(payload).select().single();
      if (data && !error) {
        setRooms((prev) => [...prev, data as DbRoom]);
        showToast(`${payload.name} added`);
        return;
      }
      remoteError = Boolean(error);
    }

    if (existingId) {
      setRooms((prev) => prev.map((r) => (r.id === existingId ? { ...r, ...payload } : r)));
    } else {
      setRooms((prev) => [...prev, { ...payload, id: `room-${Date.now()}` }]);
    }
    showToast(
      remoteError
        ? `Updated ${payload.name} for this session only`
        : existingId
          ? `Changes saved for ${payload.name}`
          : `${payload.name} added`,
      remoteError ? "error" : "success"
    );
  };

  const deleteRoom = async (id: string) => {
    const target = rooms.find((r) => r.id === id);
    if (supabase && !id.startsWith("room-")) {
      const { error } = await supabase.from("rooms").delete().eq("id", id);
      if (error) {
        showToast("Couldn't remove that room right now. Please try again.", "error");
        return;
      }
    }
    setRooms((prev) => prev.filter((r) => r.id !== id));
    showToast(target ? `${target.name} removed` : "Room removed");
  };

  const savePackage = async (payload: Omit<DbPackage, "id">, existingId?: string) => {
    let remoteError = false;
    if (supabase && existingId && !existingId.startsWith("pkg-")) {
      const { data, error } = await supabase
        .from("packages")
        .update(payload)
        .eq("id", existingId)
        .select()
        .single();
      if (data && !error) {
        setPackages((prev) => prev.map((p) => (p.id === existingId ? (data as DbPackage) : p)));
        showToast(`Changes saved for ${payload.title}`);
        return;
      }
      remoteError = Boolean(error);
    } else if (supabase && !existingId) {
      const { data, error } = await supabase.from("packages").insert(payload).select().single();
      if (data && !error) {
        setPackages((prev) => [...prev, data as DbPackage]);
        showToast(`${payload.title} added`);
        return;
      }
      remoteError = Boolean(error);
    }

    if (existingId) {
      setPackages((prev) => prev.map((p) => (p.id === existingId ? { ...p, ...payload } : p)));
    } else {
      setPackages((prev) => [...prev, { ...payload, id: `pkg-${Date.now()}` }]);
    }
    showToast(
      remoteError
        ? `Updated ${payload.title} for this session only`
        : existingId
          ? `Changes saved for ${payload.title}`
          : `${payload.title} added`,
      remoteError ? "error" : "success"
    );
  };

  const deletePackage = async (id: string) => {
    const target = packages.find((p) => p.id === id);
    if (supabase && !id.startsWith("pkg-")) {
      const { error } = await supabase.from("packages").delete().eq("id", id);
      if (error) {
        showToast("Couldn't remove that package right now. Please try again.", "error");
        return;
      }
    }
    setPackages((prev) => prev.filter((p) => p.id !== id));
    showToast(target ? `${target.title} removed` : "Package removed");
  };

  // Real-data counts only
  const bookingsNeedingReply = bookings.filter(
    (b) => BOOKING_STATUS_META[b.status].group === "needs_reply"
  ).length;
  const enquiriesNeedingReply = enquiries.filter(
    (e) => ENQUIRY_STATUS_META[e.status].group === "needs_reply"
  ).length;
  const totalNeedsReply = bookingsNeedingReply + enquiriesNeedingReply;
  const confirmedStays = bookings.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in"
  ).length;
  const weddingEventLeads = enquiries.filter(
    (e) => e.enquiry_type === "wedding" || e.enquiry_type === "event"
  ).length;

  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleKpiClick = (kpi: "needs_reply" | "confirmed" | "enquiries" | "weddings") => {
    setActiveKpi(kpi);
    if (kpi === "needs_reply") {
      if (enquiriesNeedingReply > 0) {
        setActiveTab("enquiries");
        setEnquiryKindFilter("all");
        setEnquiryStatusFilter("needs_reply");
      } else {
        setActiveTab("bookings");
        setBookingFilter("needs_reply");
      }
    } else if (kpi === "confirmed") {
      setActiveTab("bookings");
      setBookingFilter("confirmed");
    } else if (kpi === "enquiries") {
      setActiveTab("enquiries");
      setEnquiryKindFilter("all");
      setEnquiryStatusFilter("all");
    } else if (kpi === "weddings") {
      setActiveTab("enquiries");
      setEnquiryKindFilter("wedding_event");
      setEnquiryStatusFilter("all");
    }
    scrollToList();
  };

  const navTabs: { id: AdminTab; label: string; count?: number }[] = [
    { id: "bookings", label: "Room Bookings", count: bookingsNeedingReply },
    { id: "enquiries", label: "Guest Enquiries", count: enquiriesNeedingReply },
    { id: "rooms", label: "Rooms & Rates" },
    { id: "reports", label: "Quotes & Reports" },
  ];

  return (
    <div
      className="min-h-screen bg-[#F6F3EC] text-[#2C2A26] overflow-x-clip"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 42% at 50% 0%, rgba(181, 144, 75, 0.08), transparent 65%)",
      }}
    >
      <SEO
        title="Front Desk | Shree Krishna Jungle Resort"
        description="Private Front Desk console for Shree Krishna Jungle Resort, Khajuraho."
        path="/admin"
        noIndex
      />

      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E7E1D5] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left Brand */}
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B5904B]/65 bg-[#FFFFFF] font-serif text-base font-semibold tracking-wider text-[#1B4332] shadow-[0_1px_4px_rgba(27,67,50,0.06)]">
              SK
            </span>
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="truncate font-serif text-xl font-medium tracking-tight text-[#1B4332] sm:text-2xl">
                Shree Krishna
              </span>
              <span className="hidden rounded-full border border-[#E7D8B6] bg-[#FAF6EB] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8E6A28] sm:inline-flex">
                Front Desk
              </span>
            </div>
          </div>

          {/* Right Quiet Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-full border border-[#E7E1D5] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#B5904B] hover:text-[#1B4332] sm:inline-flex"
            >
              View Website <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => void fetchAll(true)}
              disabled={isRefreshing}
              aria-label="Refresh bookings and enquiries"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E7E1D5] bg-[#FFFFFF] px-3 text-xs font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#1B4332] hover:text-[#1B4332] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[#1B4332]" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E1D5] bg-[#FFFFFF]">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-7 w-7",
                  },
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-7 sm:px-6 sm:pt-10 lg:px-8">
        {/* Welcome Header */}
        <section className="space-y-2.5">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E6A61] tabular-nums">
            {formattedDate}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#1B4332] sm:text-5xl">
                {getTimeOfDayGreeting()}
              </h1>
              <p className="mt-1.5 text-sm text-[#6E6A61] sm:text-[15px]">
                {totalNeedsReply > 0 ? (
                  <>
                    You have{" "}
                    <strong className="font-semibold text-[#2C2A26]">
                      {totalNeedsReply} guest {totalNeedsReply === 1 ? "request" : "requests"}
                    </strong>{" "}
                    waiting for a reply today.
                  </>
                ) : (
                  "Everything is up to date — no pending replies right now."
                )}
              </p>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-xs font-medium text-[#1B4332] underline-offset-4 hover:underline sm:hidden"
            >
              View Website <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="pt-3">
            <div className="h-px w-full bg-[#E7E1D5]" />
            <div className="-mt-px h-[2px] w-16 bg-[#B5904B]" />
          </div>
        </section>

        {/* Interactive KPI Strip (Real Data Only) */}
        <section
          aria-label="Front Desk Summary"
          className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          <button
            type="button"
            onClick={() => handleKpiClick("needs_reply")}
            className={`group rounded-2xl border bg-[#FFFFFF] p-4 text-left shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-all duration-150 hover:border-[#B5904B] sm:p-5 ${
              totalNeedsReply > 0 ? "border-t-2 border-t-[#B5904B]" : ""
            } ${
              activeKpi === "needs_reply"
                ? "border-[#B5904B] ring-1 ring-[#B5904B]/40"
                : "border-[#E7E1D5]"
            }`}
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Needs Reply
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-[#1B4332] tabular-nums sm:text-4xl">
              {totalNeedsReply}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6A61] group-hover:text-[#1B4332]">
              {enquiriesNeedingReply} enquiries · {bookingsNeedingReply} stays
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleKpiClick("confirmed")}
            className={`group rounded-2xl border bg-[#FFFFFF] p-4 text-left shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-all duration-150 hover:border-[#B5904B] sm:p-5 ${
              activeKpi === "confirmed"
                ? "border-[#B5904B] ring-1 ring-[#B5904B]/40"
                : "border-[#E7E1D5]"
            }`}
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Confirmed Stays
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-[#1B4332] tabular-nums sm:text-4xl">
              {confirmedStays}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6A61] group-hover:text-[#1B4332]">
              {bookings.length} total room bookings
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleKpiClick("enquiries")}
            className={`group rounded-2xl border bg-[#FFFFFF] p-4 text-left shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-all duration-150 hover:border-[#B5904B] sm:p-5 ${
              activeKpi === "enquiries"
                ? "border-[#B5904B] ring-1 ring-[#B5904B]/40"
                : "border-[#E7E1D5]"
            }`}
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Total Enquiries
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-[#1B4332] tabular-nums sm:text-4xl">
              {enquiries.length}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6A61] group-hover:text-[#1B4332]">
              View all guest messages
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleKpiClick("weddings")}
            className={`group rounded-2xl border bg-[#FFFFFF] p-4 text-left shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-all duration-150 hover:border-[#B5904B] sm:p-5 ${
              activeKpi === "weddings"
                ? "border-[#B5904B] ring-1 ring-[#B5904B]/40"
                : "border-[#E7E1D5]"
            }`}
          >
            <p className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#6E6A61]">
              Weddings &amp; Events
            </p>
            <p className="mt-2 font-serif text-3xl font-medium text-[#1B4332] tabular-nums sm:text-4xl">
              {weddingEventLeads}
            </p>
            <p className="mt-1 text-[11px] text-[#6E6A61] group-hover:text-[#1B4332]">
              Lawn &amp; celebration requests
            </p>
          </button>
        </section>

        {/* Plain-English Error / Preview Notice */}
        {loadError ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F2C9C2] bg-[#FDF0EE] px-4 py-3 text-sm text-[#9B3B2E]">
            <span>{loadError}</span>
            <button
              type="button"
              onClick={() => void fetchAll(true)}
              className="rounded-lg border border-[#F2C9C2] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#9B3B2E] transition-colors hover:bg-[#FAF8F4]"
            >
              Try Again
            </button>
          </div>
        ) : usingLocalPreview && !isLoading ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7D8B6] bg-[#FAF6EB] px-4 py-2.5 text-xs text-[#7D5E23]">
            <span>Showing saved sample entries while live bookings aren&apos;t connected yet.</span>
            <button
              type="button"
              onClick={() => void fetchAll(true)}
              className="font-medium underline underline-offset-4 hover:text-[#1B4332]"
            >
              Check again
            </button>
          </div>
        ) : null}

        {/* Calm Flat Navigation Tabs */}
        <div ref={listSectionRef} className="mt-8 scroll-mt-20">
          {/* Desktop Editorial Underline Tabs */}
          <nav
            aria-label="Front Desk Sections"
            className="hidden border-b border-[#E7E1D5] sm:flex sm:items-center sm:gap-8"
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setActiveKpi(null);
                  }}
                  className={`relative inline-flex items-center gap-2 pb-3.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-[#1B4332]"
                      : "text-[#6E6A61] hover:text-[#2C2A26]"
                  }`}
                >
                  {tab.label}
                  {typeof tab.count === "number" && tab.count > 0 && (
                    <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full border border-[#F3D9A4] bg-[#FEF7E6] px-1.5 text-[11px] font-semibold text-[#9A6700] tabular-nums">
                      {tab.count}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#B5904B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Thumb-Friendly Scrollable Pill Bar */}
          <div className="relative -mx-4 sm:hidden">
            <nav
              aria-label="Front Desk Sections"
              className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setActiveKpi(null);
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${
                      isActive
                        ? "border-[#1B4332] bg-[#1B4332] text-[#FFFFFF]"
                        : "border-[#E7E1D5] bg-[#FFFFFF] text-[#2C2A26]"
                    }`}
                  >
                    {tab.label}
                    {typeof tab.count === "number" && tab.count > 0 && (
                      <span
                        className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
                          isActive
                            ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                            : "bg-[#FEF7E6] text-[#9A6700]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#F6F3EC] to-transparent" />
          </div>
        </div>

        {/* Active Module Content */}
        <section className="mt-6">
          {isLoading ? (
            <FrontDeskSkeleton />
          ) : (
            <>
              {activeTab === "bookings" && (
                <BookingsLedger
                  bookings={bookings}
                  rooms={rooms}
                  packages={packages}
                  statusGroupFilter={bookingFilter}
                  onStatusGroupFilterChange={setBookingFilter}
                  onSaveBooking={saveBooking}
                  onUpdateStatus={updateBookingStatus}
                  onBulkImport={bulkImportBookings}
                  onNotify={showToast}
                />
              )}
              {activeTab === "enquiries" && (
                <EnquiriesPipeline
                  enquiries={enquiries}
                  statusGroupFilter={enquiryStatusFilter}
                  onStatusGroupFilterChange={setEnquiryStatusFilter}
                  kindFilter={enquiryKindFilter}
                  onKindFilterChange={setEnquiryKindFilter}
                  onUpdateEnquiry={updateEnquiry}
                  onNotify={showToast}
                />
              )}
              {activeTab === "rooms" && (
                <RoomsPackagesCMS
                  rooms={rooms}
                  packages={packages}
                  onSaveRoom={saveRoom}
                  onDeleteRoom={deleteRoom}
                  onSavePackage={savePackage}
                  onDeletePackage={deletePackage}
                />
              )}
              {activeTab === "reports" && (
                <QuotesReports
                  rooms={rooms}
                  packages={packages}
                  bookings={bookings}
                  enquiries={enquiries}
                  onNotify={showToast}
                />
              )}
            </>
          )}
        </section>
      </main>

      <ToastBanner
        message={toast?.message ?? null}
        tone={toast?.tone ?? "success"}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}
