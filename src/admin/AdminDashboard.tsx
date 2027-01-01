import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { UserButton, useAuth } from "@clerk/react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import SEO from "../components/SEO";
import BookingsLedger from "./BookingsLedger";
import EnquiriesPipeline from "./EnquiriesPipeline";
import RoomsPackagesCMS from "./RoomsPackagesCMS";
import QuotesReports from "./QuotesReports";
import {
  createClerkSupabaseClient,
  isSupabaseConfigured,
  supabase as publicSupabase,
} from "../lib/supabase";
import type {
  BookingStatus,
  DbBooking,
  DbEnquiry,
  DbPackage,
  DbRoom,
} from "../lib/adminTypes";
import { DEMO_PACKAGES, DEMO_ROOMS } from "../lib/demoData";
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
  const { getToken } = useAuth();

  // Authenticated staff client sends fresh Clerk JWT so RLS `public.is_staff()` passes
  const staffSupabase = useMemo(
    () => createClerkSupabaseClient(() => getToken()),
    [getToken]
  );

  const [activeTab, setActiveTab] = useState<AdminTab>("bookings");
  const [rooms, setRooms] = useState<DbRoom[]>(DEMO_ROOMS);
  const [packages, setPackages] = useState<DbPackage[]>(DEMO_PACKAGES);
  const [bookings, setBookings] = useState<DbBooking[]>([]);
  const [enquiries, setEnquiries] = useState<DbEnquiry[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured && Boolean(staffSupabase));
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const [bookingFilter, setBookingFilter] = useState<BookingQuickFilter>("all");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<EnquiryQuickFilter>("all");
  const [enquiryKindFilter, setEnquiryKindFilter] = useState<EnquiryKindFilter>("all");
  const [activeKpi, setActiveKpi] = useState<string | null>(null);

  const [toast, setToast] = useState<{ message: string; tone: "success" | "error" } | null>(null);
  const listSectionRef = useRef<HTMLDivElement>(null);

  const showToast = useCallback((message: string, tone: "success" | "error" = "success") => {
    setToast({ message, tone });
  }, []);

  const fetchAll = useCallback(
    async (mode: "initial" | "manual" | "background" = "initial") => {
      if (!isSupabaseConfigured || !staffSupabase) {
        setIsLoading(false);
        setIsRefreshing(false);
        setIsLiveConnected(false);
        setSyncNotice("Live guest records aren't connected for this link yet.");
        return;
      }

      if (mode === "manual") setIsRefreshing(true);
      if (mode === "initial") setIsLoading(true);

      try {
        // Load public packages via anon client so catalog always succeeds
        const packagesPromise = (publicSupabase ?? staffSupabase)
          .from("packages")
          .select("*")
          .order("category");

        const [p, b, e] = await Promise.all([
          packagesPromise,
          staffSupabase.from("bookings").select("*").order("created_at", { ascending: false }),
          staffSupabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        ]);

        // Room tariffs stay synced with the resort's approved hardcoded Cottage Duplex rates.
        if (p.data && p.data.length > 0) setPackages(p.data as DbPackage[]);

        if (b.error || e.error) {
          setIsLiveConnected(false);
          setSyncNotice(
            "Live guest sync needs Clerk connected inside Supabase Authentication before upcoming entries can load here."
          );
          if (mode === "manual") {
            showToast("Live guest sync isn't connected yet.", "error");
          }
        } else {
          setBookings((b.data as DbBooking[]) || []);
          setEnquiries((e.data as DbEnquiry[]) || []);
          setSyncNotice(null);
          if (mode === "manual") {
            showToast("Front Desk is up to date");
          }
        }
      } catch {
        setIsLiveConnected(false);
        setSyncNotice("Couldn't reach live guest records right now. Tap Refresh to try again.");
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [staffSupabase, showToast]
  );

  // Initial load + automatic focus refresh + gentle 60s background sync
  useEffect(() => {
    void fetchAll("initial");

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void fetchAll("background");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchAll("background");
      }
    }, 60000);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(interval);
    };
  }, [fetchAll]);

  // Realtime live updates for every new upcoming booking & website enquiry
  useEffect(() => {
    if (!isSupabaseConfigured || !staffSupabase) return;

    const channel = staffSupabase
      .channel("front-desk-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookings" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const incoming = payload.new as DbBooking;
            setBookings((prev) =>
              prev.some((row) => row.id === incoming.id) ? prev : [incoming, ...prev]
            );
            showToast(`New booking received from ${incoming.guest_name}`);
          } else if (payload.eventType === "UPDATE") {
            const updated = payload.new as DbBooking;
            setBookings((prev) =>
              prev.map((row) => (row.id === updated.id ? updated : row))
            );
          } else if (payload.eventType === "DELETE") {
            const removedId = (payload.old as { id?: string })?.id;
            if (removedId) {
              setBookings((prev) => prev.filter((row) => row.id !== removedId));
            }
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "enquiries" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const incoming = payload.new as DbEnquiry;
            setEnquiries((prev) =>
              prev.some((row) => row.id === incoming.id) ? prev : [incoming, ...prev]
            );
            showToast(`New enquiry received from ${incoming.name}`);
          } else if (payload.eventType === "UPDATE") {
            const updated = payload.new as DbEnquiry;
            setEnquiries((prev) =>
              prev.map((row) => (row.id === updated.id ? updated : row))
            );
          } else if (payload.eventType === "DELETE") {
            const removedId = (payload.old as { id?: string })?.id;
            if (removedId) {
              setEnquiries((prev) => prev.filter((row) => row.id !== removedId));
            }
          }
        }
      )
      .subscribe((status) => {
        setIsLiveConnected(status === "SUBSCRIBED");
      });

    return () => {
      void staffSupabase.removeChannel(channel);
    };
  }, [staffSupabase, showToast]);

  const scrollToList = () => {
    window.setTimeout(() => {
      listSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const saveBooking = async (
    payload: Omit<DbBooking, "id" | "created_at">,
    existingId?: string
  ) => {
    if (!staffSupabase) {
      showToast("Live guest records aren't connected yet.", "error");
      return;
    }

    try {
      if (existingId) {
        const { data, error } = await staffSupabase
          .from("bookings")
          .update(payload)
          .eq("id", existingId)
          .select()
          .single();
        if (error || !data) {
          showToast("Couldn't save this booking right now. Please try again.", "error");
          return;
        }
        setBookings((prev) =>
          prev.map((b) => (b.id === existingId ? (data as DbBooking) : b))
        );
        showToast(`Booking updated for ${payload.guest_name}`);
      } else {
        const { data, error } = await staffSupabase
          .from("bookings")
          .insert(payload)
          .select()
          .single();
        if (error || !data) {
          showToast("Couldn't add this booking right now. Please try again.", "error");
          return;
        }
        const saved = data as DbBooking;
        setBookings((prev) => (prev.some((b) => b.id === saved.id) ? prev : [saved, ...prev]));
        showToast(`Booking added for ${payload.guest_name}`);
      }
    } catch {
      showToast("Couldn't save this booking right now. Please try again.", "error");
    }
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    if (!staffSupabase) {
      showToast("Live guest records aren't connected yet.", "error");
      return;
    }

    const target = bookings.find((b) => b.id === id);
    const previous = bookings;
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));

    const { error } = await staffSupabase.from("bookings").update({ status }).eq("id", id);
    if (error) {
      setBookings(previous);
      showToast("Couldn't update that stay. Please try again.", "error");
      return;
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
    if (!staffSupabase) {
      showToast("Live guest records aren't connected yet.", "error");
      return;
    }

    const { data, error } = await staffSupabase.from("bookings").insert(rows).select();
    if (error || !data) {
      showToast("Couldn't import past register rows right now.", "error");
      return;
    }
    const inserted = data as DbBooking[];
    setBookings((prev) => {
      const existingIds = new Set(prev.map((row) => row.id));
      const fresh = inserted.filter((row) => !existingIds.has(row.id));
      return [...fresh, ...prev];
    });
    showToast(`Added ${inserted.length} past register ${inserted.length === 1 ? "stay" : "stays"}`);
  };

  const updateEnquiry = async (
    id: string,
    patch: Partial<Pick<DbEnquiry, "status" | "assigned_quote_inr">>
  ) => {
    if (!staffSupabase) {
      showToast("Live guest records aren't connected yet.", "error");
      return;
    }

    const target = enquiries.find((e) => e.id === id);
    const previous = enquiries;
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));

    const { error } = await staffSupabase.from("enquiries").update(patch).eq("id", id);
    if (error) {
      setEnquiries(previous);
      showToast("Couldn't update that enquiry. Please try again.", "error");
      return;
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
    if (staffSupabase && existingId && !existingId.startsWith("room-")) {
      const { data, error } = await staffSupabase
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
      showToast("Couldn't update that room right now. Please try again.", "error");
      return;
    }
    if (staffSupabase && !existingId) {
      const { data, error } = await staffSupabase.from("rooms").insert(payload).select().single();
      if (data && !error) {
        setRooms((prev) => [...prev, data as DbRoom]);
        showToast(`${payload.name} added`);
        return;
      }
      showToast("Couldn't add that room right now. Please try again.", "error");
      return;
    }

    if (existingId) {
      setRooms((prev) => prev.map((r) => (r.id === existingId ? { ...r, ...payload } : r)));
      showToast(`Updated ${payload.name} for this session`);
    }
  };

  const deleteRoom = async (id: string) => {
    const target = rooms.find((r) => r.id === id);
    if (staffSupabase && !id.startsWith("room-")) {
      const { error } = await staffSupabase.from("rooms").delete().eq("id", id);
      if (error) {
        showToast("Couldn't remove that room right now. Please try again.", "error");
        return;
      }
    }
    setRooms((prev) => prev.filter((r) => r.id !== id));
    showToast(target ? `${target.name} removed` : "Room removed");
  };

  const savePackage = async (payload: Omit<DbPackage, "id">, existingId?: string) => {
    if (staffSupabase && existingId && !existingId.startsWith("pkg-")) {
      const { data, error } = await staffSupabase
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
      showToast("Couldn't update that package right now. Please try again.", "error");
      return;
    }
    if (staffSupabase && !existingId) {
      const { data, error } = await staffSupabase
        .from("packages")
        .insert(payload)
        .select()
        .single();
      if (data && !error) {
        setPackages((prev) => [...prev, data as DbPackage]);
        showToast(`${payload.title} added`);
        return;
      }
      showToast("Couldn't add that package right now. Please try again.", "error");
      return;
    }

    if (existingId) {
      setPackages((prev) => prev.map((p) => (p.id === existingId ? { ...p, ...payload } : p)));
      showToast(`Updated ${payload.title} for this session`);
    }
  };

  const deletePackage = async (id: string) => {
    const target = packages.find((p) => p.id === id);
    if (staffSupabase && !id.startsWith("pkg-")) {
      const { error } = await staffSupabase.from("packages").delete().eq("id", id);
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
              {isLiveConnected && !syncNotice && (
                <span className="hidden items-center gap-1.5 rounded-full border border-[#C3DFCF] bg-[#ECF5F0] px-2.5 py-0.5 text-[10.5px] font-medium text-[#1B4332] md:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332]" />
                  Live
                </span>
              )}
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
              onClick={() => void fetchAll("manual")}
              disabled={isRefreshing}
              aria-label="Refresh bookings and enquiries"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E7E1D5] bg-[#FFFFFF] px-3 text-xs font-medium text-[#2C2A26] transition-colors duration-150 hover:border-[#1B4332] hover:text-[#1B4332] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[#1B4332]" : ""}`}
              />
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
                ) : bookings.length === 0 && enquiries.length === 0 ? (
                  "Ready for new guest bookings and website enquiries."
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

        {/* Interactive KPI Strip (Live Data Only) */}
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
              {enquiriesNeedingReply} {enquiriesNeedingReply === 1 ? "enquiry" : "enquiries"} ·{" "}
              {bookingsNeedingReply} {bookingsNeedingReply === 1 ? "stay" : "stays"}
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
              {bookings.length} total room {bookings.length === 1 ? "booking" : "bookings"}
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

        {/* Plain-English Live Connection Notice (only shown if needed) */}
        {syncNotice && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F2C9C2] bg-[#FDF0EE] px-4 py-3 text-xs sm:text-sm text-[#9B3B2E]">
            <span>{syncNotice}</span>
            <button
              type="button"
              onClick={() => void fetchAll("manual")}
              className="rounded-lg border border-[#F2C9C2] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#9B3B2E] transition-colors hover:bg-[#FAF8F4]"
            >
              Try Again
            </button>
          </div>
        )}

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
