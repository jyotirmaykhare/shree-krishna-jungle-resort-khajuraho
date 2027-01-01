import { useEffect, useState } from "react";
import { SignOutButton, UserButton, useUser } from "@clerk/react";
import {
  BedDouble,
  BookOpen,
  FileText,
  LogOut,
  MessageSquare,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import BookingsLedger from "./BookingsLedger";
import EnquiriesPipeline from "./EnquiriesPipeline";
import RoomsPackagesCMS from "./RoomsPackagesCMS";
import QuotesReports from "./QuotesReports";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import {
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

type AdminTab = "bookings" | "enquiries" | "cms" | "reports";

interface TabDef {
  id: AdminTab;
  num: string;
  label: string;
  subtitle: string;
  icon: typeof BookOpen;
  accent: string;
  hoverStyle: string;
  activeStyle: string;
}

const TABS: TabDef[] = [
  {
    id: "bookings",
    num: "I",
    label: "Bookings Ledger",
    subtitle: "Active stays & legacy CSV records",
    icon: BookOpen,
    accent: "#0F766E",
    hoverStyle: "hover:text-[#E7C658] hover:border-[#E7C658]/35",
    activeStyle: "border-[#E7C658] bg-[#E7C658]/10 text-[#FAF6EF]",
  },
  {
    id: "enquiries",
    num: "II",
    label: "Enquiries Pipeline",
    subtitle: "Leads, quotes & WhatsApp replies",
    icon: MessageSquare,
    accent: "#0369A1",
    hoverStyle: "hover:text-[#E7C658] hover:border-[#E7C658]/35",
    activeStyle: "border-[#E7C658] bg-[#E7C658]/10 text-[#FAF6EF]",
  },
  {
    id: "cms",
    num: "III",
    label: "Rooms & Packages",
    subtitle: "Simple fixed tariffs & inclusions",
    icon: BedDouble,
    accent: "#9E3B2B",
    hoverStyle: "hover:text-[#E7C658] hover:border-[#E7C658]/35",
    activeStyle: "border-[#E7C658] bg-[#E7C658]/10 text-[#FAF6EF]",
  },
  {
    id: "reports",
    num: "IV",
    label: "Quotes & Reports",
    subtitle: "PDF proposals & CSV exports",
    icon: FileText,
    accent: "#9C6B21",
    hoverStyle: "hover:text-[#E7C658] hover:border-[#E7C658]/35",
    activeStyle: "border-[#E7C658] bg-[#E7C658]/10 text-[#FAF6EF]",
  },
];

export default function AdminDashboard() {
  const { user } = useUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress || "staff";
  const userRole = String(user?.publicMetadata?.role || "admin");

  const [activeTab, setActiveTab] = useState<AdminTab>("bookings");
  const [rooms, setRooms] = useState<DbRoom[]>(DEMO_ROOMS);
  const [packages, setPackages] = useState<DbPackage[]>(DEMO_PACKAGES);
  const [bookings, setBookings] = useState<DbBooking[]>(DEMO_BOOKINGS);
  const [enquiries, setEnquiries] = useState<DbEnquiry[]>(DEMO_ENQUIRIES);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    (async () => {
      const [r, p, b, e] = await Promise.all([
        supabase.from("rooms").select("*").order("name"),
        supabase.from("packages").select("*").order("category"),
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
      ]);
      // Room tariffs are hardcoded via DEMO_ROOMS across the site; uncomment below if syncing rooms from Supabase.
      // if (r.data && r.data.length > 0) setRooms(r.data as DbRoom[]);
      if (p.data && p.data.length > 0) setPackages(p.data as DbPackage[]);
      if (b.data) setBookings(b.data as DbBooking[]);
      if (e.data) setEnquiries(e.data as DbEnquiry[]);
    })();
  }, []);

  const saveBooking = async (payload: Omit<DbBooking, "id" | "created_at">, existingId?: string) => {
    if (supabase) {
      if (existingId && !existingId.startsWith("bk-") && !existingId.startsWith("local-")) {
        const { data } = await supabase.from("bookings").update(payload).eq("id", existingId).select().single();
        if (data) {
          setBookings((prev) => prev.map((b) => (b.id === existingId ? (data as DbBooking) : b)));
          return;
        }
      } else if (!existingId) {
        const { data } = await supabase.from("bookings").insert(payload).select().single();
        if (data) {
          setBookings((prev) => [data as DbBooking, ...prev]);
          return;
        }
      }
    }
    if (existingId) {
      setBookings((prev) => prev.map((b) => (b.id === existingId ? { ...b, ...payload } : b)));
    } else {
      setBookings((prev) => [
        { ...payload, id: `local-${Date.now()}`, created_at: new Date().toISOString() },
        ...prev,
      ]);
    }
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    if (supabase) {
      await supabase.from("bookings").update({ status }).eq("id", id);
    }
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const bulkImportBookings = async (rows: Omit<DbBooking, "id" | "created_at">[]) => {
    if (supabase) {
      const { data } = await supabase.from("bookings").insert(rows).select();
      if (data) {
        setBookings((prev) => [...(data as DbBooking[]), ...prev]);
        return;
      }
    }
    const created: DbBooking[] = rows.map((r, idx) => ({
      ...r,
      id: `imp-${Date.now()}-${idx}`,
      created_at: new Date().toISOString(),
    }));
    setBookings((prev) => [...created, ...prev]);
  };

  const updateEnquiry = async (
    id: string,
    patch: Partial<Pick<DbEnquiry, "status" | "assigned_quote_inr">>
  ) => {
    if (supabase) {
      await supabase.from("enquiries").update(patch).eq("id", id);
    }
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const saveRoom = async (payload: Omit<DbRoom, "id">, existingId?: string) => {
    if (supabase) {
      if (existingId) {
        const { data } = await supabase.from("rooms").update(payload).eq("id", existingId).select().single();
        if (data) {
          setRooms((prev) => prev.map((r) => (r.id === existingId ? (data as DbRoom) : r)));
          return;
        }
      } else {
        const { data } = await supabase.from("rooms").insert(payload).select().single();
        if (data) {
          setRooms((prev) => [...prev, data as DbRoom]);
          return;
        }
      }
    }
    if (existingId) {
      setRooms((prev) => prev.map((r) => (r.id === existingId ? { ...r, ...payload } : r)));
    } else {
      setRooms((prev) => [...prev, { ...payload, id: `room-${Date.now()}` }]);
    }
  };

  const deleteRoom = async (id: string) => {
    if (supabase) await supabase.from("rooms").delete().eq("id", id);
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const savePackage = async (payload: Omit<DbPackage, "id">, existingId?: string) => {
    if (supabase) {
      if (existingId) {
        const { data } = await supabase.from("packages").update(payload).eq("id", existingId).select().single();
        if (data) {
          setPackages((prev) => prev.map((p) => (p.id === existingId ? (data as DbPackage) : p)));
          return;
        }
      } else {
        const { data } = await supabase.from("packages").insert(payload).select().single();
        if (data) {
          setPackages((prev) => [...prev, data as DbPackage]);
          return;
        }
      }
    }
    if (existingId) {
      setPackages((prev) => prev.map((p) => (p.id === existingId ? { ...p, ...payload } : p)));
    } else {
      setPackages((prev) => [...prev, { ...payload, id: `pkg-${Date.now()}` }]);
    }
  };

  const deletePackage = async (id: string) => {
    if (supabase) await supabase.from("packages").delete().eq("id", id);
    setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const activeDef = TABS.find((t) => t.id === activeTab) || TABS[0];
  const confirmedRevenue = bookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + Number(b.quoted_total_inr || 0), 0);
  const openEnquiries = enquiries.filter(
    (e) => e.status === "new" || e.status === "quoted" || e.status === "follow_up"
  ).length;

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1C261F] flex flex-col lg:flex-row">
      <SEO
        title="Admin Dashboard"
        description="Private staff management console for Shree Krishna Jungle Resort."
        path="/admin"
        noIndex
      />
      {/* Bespoke Heritage Forest Left Rail (non-sticky, scrolls naturally) */}
      <aside className="bg-[#182620] text-[#F5EFE4] lg:w-72 lg:shrink-0 p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C9963B]/25">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#E8DFD0]/60 hover:text-[#E7C658] transition-colors"
          >
            <ArrowLeft className="h-3 w-3" /> Return to Resort
          </Link>

          <div className="mt-7 pb-6 border-b border-[#E7C658]/20">
            <p className="font-serif text-3xl font-light tracking-wide text-[#FAF6EF]">
              Shree Krishna
            </p>
            <p className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.34em] text-[#E7C658]">
              Khajuraho · Desk Console
            </p>
          </div>

          <nav aria-label="Dashboard Modules" className="mt-7 space-y-1.5">
            {TABS.map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex w-full items-center gap-3.5 border-l-2 px-4 py-3 text-left transition-all duration-[180ms] ${
                    isActive
                      ? t.activeStyle
                      : `border-transparent text-[#E8DFD0]/70 ${t.hoverStyle}`
                  }`}
                >
                  <span className="font-serif text-base italic text-[#E7C658] w-5 shrink-0">
                    {t.num}.
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-medium tracking-[0.12em] uppercase">
                      {t.label}
                    </span>
                    <span className="block text-[10px] text-[#E8DFD0]/45 truncate">
                      {t.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Minimal Clerk Account Footer */}
        <div className="mt-10 border-t border-[#E7C658]/20 pt-5 space-y-4">
          <div className="flex items-center gap-3">
            <UserButton />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#FAF6EF] truncate">{userEmail}</p>
              <p className="text-[9px] uppercase tracking-[0.26em] text-[#E7C658]">{userRole}</p>
            </div>
          </div>

          <SignOutButton redirectUrl="/">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 border border-[#E8DFD0]/20 px-4 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#E8DFD0]/80 transition-colors duration-[180ms] hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </SignOutButton>
        </div>
      </aside>

      {/* Main Editorial Workspace (zero sticky top bar) */}
      <main className="flex-1 px-6 py-8 md:px-12 md:py-10 space-y-10 overflow-x-hidden">
        {/* Clean Magazine-Style Header */}
        <header className="space-y-8 border-b border-[#704E2A]/22 pb-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.34em]"
                style={{ color: activeDef.accent }}
              >
                Chapter {activeDef.num} — Management Desk
              </p>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl font-light text-[#1C261F]">
                {activeDef.label}
              </h2>
              <p className="mt-1.5 text-xs text-[#53493E]">{activeDef.subtitle}</p>
            </div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#53493E] tabular-nums">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {/* Open Architectural KPI Strip (Hairline Divided, No Boxy AI Cards) */}
          <div className="grid grid-cols-2 divide-y divide-[#704E2A]/18 border-t border-[#704E2A]/18 pt-6 md:grid-cols-4 md:divide-y-0 md:divide-x">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className="group px-4 py-3 text-left transition-colors hover:bg-[#DDD1BC]/50 md:first:pl-0"
            >
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#53493E] group-hover:text-[#0F766E]">
                Bookings Ledger
              </span>
              <p className="mt-1.5 font-serif text-4xl font-light text-[#1C261F] group-hover:text-[#0F766E] tabular-nums">
                {bookings.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("enquiries")}
              className="group px-4 py-3 text-left transition-colors hover:bg-[#DDD1BC]/50"
            >
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#53493E] group-hover:text-[#0369A1]">
                Open Enquiries
              </span>
              <p className="mt-1.5 font-serif text-4xl font-light text-[#1C261F] group-hover:text-[#0369A1] tabular-nums">
                {openEnquiries}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("cms")}
              className="group px-4 py-3 text-left transition-colors hover:bg-[#DDD1BC]/50"
            >
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#53493E] group-hover:text-[#9E3B2B]">
                Rooms / Packages
              </span>
              <p className="mt-1.5 font-serif text-4xl font-light text-[#1C261F] group-hover:text-[#9E3B2B] tabular-nums">
                {rooms.length} <span className="text-2xl text-[#53493E]/60">/ {packages.length}</span>
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("reports")}
              className="group px-4 py-3 text-left transition-colors hover:bg-[#DDD1BC]/50"
            >
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#53493E] group-hover:text-[#9C6B21]">
                Quoted Value
              </span>
              <p className="mt-1.5 font-serif text-4xl font-light text-[#9E3B2B] group-hover:text-[#9C6B21] tabular-nums">
                ₹{confirmedRevenue.toLocaleString("en-IN")}
              </p>
            </button>
          </div>
        </header>

        {/* Active Module */}
        <section className="pb-12">
          {activeTab === "bookings" && (
            <BookingsLedger
              bookings={bookings}
              rooms={rooms}
              packages={packages}
              onSaveBooking={saveBooking}
              onUpdateStatus={updateBookingStatus}
              onBulkImport={bulkImportBookings}
            />
          )}
          {activeTab === "enquiries" && (
            <EnquiriesPipeline enquiries={enquiries} onUpdateEnquiry={updateEnquiry} />
          )}
          {activeTab === "cms" && (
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
            />
          )}
        </section>
      </main>
    </div>
  );
}
