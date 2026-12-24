import { useEffect, useState } from "react";
import {
  BedDouble,
  BookOpen,
  Calculator,
  FileText,
  LogOut,
  MessageSquare,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AdminOtpLogin from "./AdminOtpLogin";
import BookingsLedger from "./BookingsLedger";
import EnquiriesPipeline from "./EnquiriesPipeline";
import RoomsPackagesCMS from "./RoomsPackagesCMS";
import PricingPathway from "./PricingPathway";
import QuotesReports from "./QuotesReports";
import StaffAccessManager from "./StaffAccessManager";
import { supabase } from "../lib/supabase";
import {
  BookingStatus,
  DbBooking,
  DbEnquiry,
  DbPackage,
  DbPricingRule,
  DbRoom,
  DbStaffMember,
} from "../lib/adminTypes";
import {
  DEMO_BOOKINGS,
  DEMO_ENQUIRIES,
  DEMO_PACKAGES,
  DEMO_PRICING_RULES,
  DEMO_ROOMS,
  DEMO_STAFF,
} from "../lib/demoData";

type AdminTab = "bookings" | "enquiries" | "cms" | "pricing" | "reports" | "account";

interface TabDef {
  id: AdminTab;
  label: string;
  icon: typeof BookOpen;
  accentHex: string;
  hoverClass: string;
  activeClass: string;
}

const TABS: TabDef[] = [
  {
    id: "bookings",
    label: "Bookings Ledger",
    icon: BookOpen,
    accentHex: "#0F766E",
    hoverClass:
      "hover:border-[#0F766E]/50 hover:bg-[#0F766E]/10 hover:text-[#0F766E] focus-visible:border-[#0F766E]/60 focus-visible:text-[#0F766E]",
    activeClass: "border-[#0F766E]/60 bg-[#0F766E]/15 text-[#0F766E] shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]",
  },
  {
    id: "enquiries",
    label: "Enquiries Pipeline",
    icon: MessageSquare,
    accentHex: "#0369A1",
    hoverClass:
      "hover:border-[#0369A1]/50 hover:bg-[#0369A1]/10 hover:text-[#0369A1] focus-visible:border-[#0369A1]/60 focus-visible:text-[#0369A1]",
    activeClass: "border-[#0369A1]/60 bg-[#0369A1]/15 text-[#0369A1] shadow-[0_0_20px_-6px_rgba(56,189,248,0.5)]",
  },
  {
    id: "cms",
    label: "Rooms & Packages",
    icon: BedDouble,
    accentHex: "#B45309",
    hoverClass:
      "hover:border-[#B45309]/50 hover:bg-[#B45309]/10 hover:text-[#B45309] focus-visible:border-[#B45309]/60 focus-visible:text-[#B45309]",
    activeClass: "border-[#B45309]/60 bg-[#B45309]/15 text-[#B45309] shadow-[0_0_20px_-6px_rgba(180,83,9,0.28)]",
  },
  {
    id: "pricing",
    label: "Dynamic Pricing",
    icon: Calculator,
    accentHex: "#BE123C",
    hoverClass:
      "hover:border-[#BE123C]/50 hover:bg-[#BE123C]/10 hover:text-[#BE123C] focus-visible:border-[#BE123C]/60 focus-visible:text-[#BE123C]",
    activeClass: "border-[#BE123C]/60 bg-[#BE123C]/15 text-[#BE123C] shadow-[0_0_20px_-6px_rgba(251,113,133,0.5)]",
  },
  {
    id: "reports",
    label: "Quotes & Reports",
    icon: FileText,
    accentHex: "#A16207",
    hoverClass:
      "hover:border-[#A16207]/50 hover:bg-[#A16207]/10 hover:text-[#A16207] focus-visible:border-[#A16207]/60 focus-visible:text-[#A16207]",
    activeClass: "border-[#A16207]/60 bg-[#A16207]/15 text-[#A16207] shadow-[0_0_20px_-6px_rgba(234,179,8,0.5)]",
  },
];

export default function AdminDashboard({
  initialView = "dashboard",
}: {
  initialView?: "login" | "dashboard";
}) {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState<"none" | "supabase" | "demo">("none");
  const [userEmail, setUserEmail] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("bookings");

  const [rooms, setRooms] = useState<DbRoom[]>(DEMO_ROOMS);
  const [packages, setPackages] = useState<DbPackage[]>(DEMO_PACKAGES);
  const [rules, setRules] = useState<DbPricingRule[]>(DEMO_PRICING_RULES);
  const [bookings, setBookings] = useState<DbBooking[]>(DEMO_BOOKINGS);
  const [enquiries, setEnquiries] = useState<DbEnquiry[]>(DEMO_ENQUIRIES);
  const [staff, setStaff] = useState<DbStaffMember[]>(DEMO_STAFF);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setAuthMode("supabase");
        setUserEmail(data.session.user.email || data.session.user.phone || "staff");
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setAuthMode("supabase");
        setUserEmail(session.user.email || session.user.phone || "staff");
      } else {
        setAuthMode((prev) => (prev === "supabase" ? "none" : prev));
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (authMode !== "supabase" || !supabase) return;
    (async () => {
      const [r, p, pr, b, e, s] = await Promise.all([
        supabase.from("rooms").select("*").order("name"),
        supabase.from("packages").select("*").order("category"),
        supabase.from("pricing_rules").select("*").order("priority", { ascending: false }),
        supabase.from("bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("staff_allowlist").select("*").order("created_at", { ascending: true }),
      ]);
      if (r.data) setRooms(r.data as DbRoom[]);
      if (p.data) setPackages(p.data as DbPackage[]);
      if (pr.data) setRules(pr.data as DbPricingRule[]);
      if (b.data) setBookings(b.data as DbBooking[]);
      if (e.data) setEnquiries(e.data as DbEnquiry[]);
      if (s.data) setStaff(s.data as DbStaffMember[]);
    })();
  }, [authMode]);

  const handleLogout = async () => {
    if (authMode === "supabase" && supabase) {
      await supabase.auth.signOut();
    }
    setAuthMode("none");
    setUserEmail("");
    navigate("/admin/login", { replace: true });
  };

  if (initialView === "login" || authMode === "none") {
    return (
      <AdminOtpLogin
        onAuthenticated={(mode, identity) => {
          setAuthMode(mode);
          setUserEmail(identity);
          navigate("/admin", { replace: true });
        }}
      />
    );
  }

  const saveBooking = async (payload: Omit<DbBooking, "id" | "created_at">, existingId?: string) => {
    if (authMode === "supabase" && supabase) {
      if (existingId) {
        const { data } = await supabase.from("bookings").update(payload).eq("id", existingId).select().single();
        if (data) setBookings((prev) => prev.map((b) => (b.id === existingId ? (data as DbBooking) : b)));
      } else {
        const { data } = await supabase.from("bookings").insert(payload).select().single();
        if (data) setBookings((prev) => [data as DbBooking, ...prev]);
      }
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
  };

  const updateBookingStatus = async (id: string, status: BookingStatus) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("bookings").update({ status }).eq("id", id);
    }
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const bulkImportBookings = async (rows: Omit<DbBooking, "id" | "created_at">[]) => {
    if (authMode === "supabase" && supabase) {
      const { data } = await supabase.from("bookings").insert(rows).select();
      if (data) setBookings((prev) => [...(data as DbBooking[]), ...prev]);
      return;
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
    if (authMode === "supabase" && supabase) {
      await supabase.from("enquiries").update(patch).eq("id", id);
    }
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const saveRoom = async (payload: Omit<DbRoom, "id">, existingId?: string) => {
    if (authMode === "supabase" && supabase) {
      if (existingId) {
        const { data } = await supabase.from("rooms").update(payload).eq("id", existingId).select().single();
        if (data) setRooms((prev) => prev.map((r) => (r.id === existingId ? (data as DbRoom) : r)));
      } else {
        const { data } = await supabase.from("rooms").insert(payload).select().single();
        if (data) setRooms((prev) => [...prev, data as DbRoom]);
      }
      return;
    }
    if (existingId) {
      setRooms((prev) => prev.map((r) => (r.id === existingId ? { ...r, ...payload } : r)));
    } else {
      setRooms((prev) => [...prev, { ...payload, id: `room-${Date.now()}` }]);
    }
  };

  const deleteRoom = async (id: string) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("rooms").delete().eq("id", id);
    }
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const savePackage = async (payload: Omit<DbPackage, "id">, existingId?: string) => {
    if (authMode === "supabase" && supabase) {
      if (existingId) {
        const { data } = await supabase.from("packages").update(payload).eq("id", existingId).select().single();
        if (data) setPackages((prev) => prev.map((p) => (p.id === existingId ? (data as DbPackage) : p)));
      } else {
        const { data } = await supabase.from("packages").insert(payload).select().single();
        if (data) setPackages((prev) => [...prev, data as DbPackage]);
      }
      return;
    }
    if (existingId) {
      setPackages((prev) => prev.map((p) => (p.id === existingId ? { ...p, ...payload } : p)));
    } else {
      setPackages((prev) => [...prev, { ...payload, id: `pkg-${Date.now()}` }]);
    }
  };

  const deletePackage = async (id: string) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("packages").delete().eq("id", id);
    }
    setPackages((prev) => prev.filter((p) => p.id !== id));
  };

  const saveRule = async (payload: Omit<DbPricingRule, "id">) => {
    if (authMode === "supabase" && supabase) {
      const { data } = await supabase.from("pricing_rules").insert(payload).select().single();
      if (data) setRules((prev) => [data as DbPricingRule, ...prev]);
      return;
    }
    setRules((prev) => [{ ...payload, id: `rule-${Date.now()}` }, ...prev]);
  };

  const deleteRule = async (id: string) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("pricing_rules").delete().eq("id", id);
    }
    setRules((prev) => prev.filter((r) => r.id !== id));
  };

  const saveStaff = async (payload: Omit<DbStaffMember, "id" | "created_at">) => {
    if (authMode === "supabase" && supabase) {
      const { data } = await supabase.from("staff_allowlist").insert(payload).select().single();
      if (data) setStaff((prev) => [...prev, data as DbStaffMember]);
      return;
    }
    setStaff((prev) => [
      ...prev,
      { ...payload, id: `staff-${Date.now()}`, created_at: new Date().toISOString() },
    ]);
  };

  const toggleStaffActive = async (id: string, is_active: boolean) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("staff_allowlist").update({ is_active }).eq("id", id);
    }
    setStaff((prev) => prev.map((m) => (m.id === id ? { ...m, is_active } : m)));
  };

  const deleteStaff = async (id: string) => {
    if (authMode === "supabase" && supabase) {
      await supabase.from("staff_allowlist").delete().eq("id", id);
    }
    setStaff((prev) => prev.filter((m) => m.id !== id));
  };

  const activeDef = TABS.find((t) => t.id === activeTab);

  return (
    <div className="min-h-screen bg-[#E8DFD0] text-[#1F2A24] flex flex-col lg:flex-row">
      {/* Left Rail (non-sticky, scrolls naturally with the document) */}
      <aside className="bg-[#DDD1BC] border-b lg:border-b-0 lg:border-r border-[#704E2A]/20 lg:w-68 lg:shrink-0 p-6 flex flex-col justify-between">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#5C554C] hover:text-[#B47B2B] transition-colors duration-180"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Resort
          </Link>

          <div className="mt-5">
            <h1 className="font-serif text-2xl font-light tracking-wide text-[#1F2A24]">
              Shri Krishna
            </h1>
            <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#B47B2B]">
              <Sparkles className="h-3 w-3" />
              {authMode === "supabase" ? "Live Supabase" : "Demo Preview"}
            </p>
          </div>

          <nav aria-label="Dashboard Modules" className="mt-8 space-y-2">
            {TABS.map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all duration-[180ms] outline-none ${
                    isActive
                      ? t.activeClass
                      : `border-transparent bg-transparent text-[#5C554C] ${t.hoverClass}`
                  }`}
                >
                  <t.icon className="h-4 w-4 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Separated Admin Access Section */}
        <div className="mt-8 border-t border-[#704E2A]/20 pt-5 space-y-2">
          <p className="px-3 text-[9px] font-medium uppercase tracking-[0.3em] text-[#5C554C]/60">
            Admin Access
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("account")}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all duration-[180ms] outline-none ${
              activeTab === "account"
                ? "border-[#B47B2B]/60 bg-[#B47B2B]/15 text-[#B47B2B]"
                : "border-transparent text-[#5C554C] hover:border-[#B47B2B]/50 hover:bg-[#B47B2B]/10 hover:text-[#B47B2B]"
            }`}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Admin Login &amp; Session</span>
          </button>
          <div className="px-3.5 pt-1 text-[11px] text-[#5C554C]/70 truncate">{userEmail}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl border border-transparent px-3.5 py-2 text-xs text-[#5C554C] hover:border-[#BE123C]/40 hover:bg-[#BE123C]/10 hover:text-[#BE123C] transition-all duration-[180ms]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace (strictly NO sticky or fixed top bar) */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-x-hidden">
        {/* Clean Non-Sticky Editorial Header */}
        <header className="space-y-6 border-b border-[#704E2A]/20 pb-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="text-[10px] font-medium uppercase tracking-[0.32em]"
                style={{ color: activeDef?.accentHex || "#B47B2B" }}
              >
                Hospitality Console
              </p>
              <h2 className="mt-1.5 font-serif text-4xl md:text-5xl font-light text-[#1F2A24]">
                {activeTab === "account"
                  ? "Admin Login & Session"
                  : activeDef?.label}
              </h2>
            </div>
          </div>

          {/* Per-Function Interactive KPI Tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <button
              type="button"
              onClick={() => setActiveTab("bookings")}
              className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-4 text-left transition-all duration-[180ms] hover:border-[#0F766E]/60 hover:bg-[#0F766E]/10"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
                Bookings
              </span>
              <p className="mt-1.5 font-serif text-3xl text-[#0F766E] tabular-nums">
                {bookings.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("enquiries")}
              className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-4 text-left transition-all duration-[180ms] hover:border-[#0369A1]/60 hover:bg-[#0369A1]/10"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
                Enquiries
              </span>
              <p className="mt-1.5 font-serif text-3xl text-[#0369A1] tabular-nums">
                {enquiries.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("cms")}
              className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-4 text-left transition-all duration-[180ms] hover:border-[#A84332]/60 hover:bg-[#A84332]/10"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
                Rooms / Pkgs
              </span>
              <p className="mt-1.5 font-serif text-3xl text-[#A84332] tabular-nums">
                {rooms.length} <span className="text-lg text-[#7E22CE]">/ {packages.length}</span>
              </p>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("pricing")}
              className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-4 text-left transition-all duration-[180ms] hover:border-[#BE123C]/60 hover:bg-[#BE123C]/10"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C554C]">
                Pricing Rules
              </span>
              <p className="mt-1.5 font-serif text-3xl text-[#BE123C] tabular-nums">
                {rules.length}
              </p>
            </button>
          </div>
        </header>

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
        {activeTab === "pricing" && (
          <PricingPathway
            rules={rules}
            rooms={rooms}
            packages={packages}
            onSaveRule={saveRule}
            onDeleteRule={deleteRule}
          />
        )}
        {activeTab === "reports" && (
          <QuotesReports
            rooms={rooms}
            packages={packages}
            rules={rules}
            bookings={bookings}
            enquiries={enquiries}
          />
        )}
        {activeTab === "account" && (
          <div className="space-y-6">
            <div className="max-w-2xl rounded-2xl border border-[#B47B2B]/35 bg-[#F3ECE0] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B21]">
                <ShieldCheck className="h-4 w-4" /> Dual-Channel OTP Session
              </div>
              <div className="space-y-1.5 text-sm text-[#1C261F]">
                <p>
                  <span className="text-[#53493E]">Signed in as:</span> {userEmail}
                </p>
                <p>
                  <span className="text-[#53493E]">Session mode:</span>{" "}
                  {authMode === "supabase"
                    ? "Live Supabase OTP Authentication"
                    : "Local Dev Preview (import.meta.env.DEV)"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-full border border-[#9E3B2B]/50 bg-[#9E3B2B]/10 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E3B2B] transition-all duration-[180ms] hover:bg-[#9E3B2B] hover:text-[#FAF6EF]"
              >
                <LogOut className="h-3.5 w-3.5" /> Open OTP Login / Sign Out
              </button>
            </div>

            <StaffAccessManager
              staff={staff}
              onSaveStaff={saveStaff}
              onToggleActive={toggleStaffActive}
              onDeleteStaff={deleteStaff}
            />
          </div>
        )}
      </main>
    </div>
  );
}
