import type { FormEvent } from "react";
import { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import type { DbPackage, DbRoom, PackageCategory } from "../lib/adminTypes";
import { MEAL_PLAN_LABELS, formatINR } from "./frontDeskFormat";

const PACKAGE_CATEGORIES: PackageCategory[] = [
  "wedding",
  "reception",
  "birthday",
  "anniversary",
  "corporate",
  "festival",
];

const PACKAGE_LABELS: Record<PackageCategory, string> = {
  wedding: "Wedding",
  reception: "Reception",
  birthday: "Birthday",
  anniversary: "Anniversary",
  corporate: "Corporate Gathering",
  festival: "Seasonal Dinner",
};

interface RoomsPackagesCMSProps {
  rooms: DbRoom[];
  packages: DbPackage[];
  onSaveRoom: (room: Omit<DbRoom, "id">, existingId?: string) => Promise<void>;
  onDeleteRoom: (id: string) => Promise<void>;
  onSavePackage: (pkg: Omit<DbPackage, "id">, existingId?: string) => Promise<void>;
  onDeletePackage: (id: string) => Promise<void>;
}

export default function RoomsPackagesCMS({
  rooms,
  packages,
  onSaveRoom,
  onDeleteRoom,
  onSavePackage,
  onDeletePackage,
}: RoomsPackagesCMSProps) {
  const [subTab, setSubTab] = useState<"rooms" | "packages">("rooms");
  const [roomModal, setRoomModal] = useState(false);
  const [pkgModal, setPkgModal] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | undefined>();
  const [editingPkgId, setEditingPkgId] = useState<string | undefined>();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [roomForm, setRoomForm] = useState<Omit<DbRoom, "id">>({
    slug: "",
    name: "",
    max_guests: 2,
    base_rate_inr: 2500,
    extra_bed_inr: 800,
    meal_plans: { EP: 0, CP: 450, MAP: 1100, AP: 1650 },
    total_units: 4,
    is_active: true,
  });

  const [pkgForm, setPkgForm] = useState<Omit<DbPackage, "id">>({
    category: "wedding",
    title: "",
    venue_name: "Grand Celebration Lawn",
    min_guests: 50,
    max_guests: 300,
    base_price_inr: 150000,
    inclusions: [],
    is_active: true,
  });
  const [inclusionsText, setInclusionsText] = useState("");

  const openAddRoom = () => {
    setEditingRoomId(undefined);
    setRoomForm({
      slug: "",
      name: "",
      max_guests: 2,
      base_rate_inr: 2500,
      extra_bed_inr: 800,
      meal_plans: { EP: 0, CP: 450, MAP: 1100, AP: 1650 },
      total_units: 4,
      is_active: true,
    });
    setRoomModal(true);
  };

  const openEditRoom = (r: DbRoom) => {
    setEditingRoomId(r.id);
    setRoomForm({
      slug: r.slug,
      name: r.name,
      max_guests: r.max_guests,
      base_rate_inr: r.base_rate_inr,
      extra_bed_inr: r.extra_bed_inr,
      meal_plans: { ...r.meal_plans },
      total_units: r.total_units,
      is_active: r.is_active,
    });
    setRoomModal(true);
  };

  const submitRoom = async (e: FormEvent) => {
    e.preventDefault();
    const slug =
      roomForm.slug.trim() ||
      roomForm.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    await onSaveRoom({ ...roomForm, slug }, editingRoomId);
    setRoomModal(false);
  };

  const openAddPkg = () => {
    setEditingPkgId(undefined);
    setPkgForm({
      category: "wedding",
      title: "",
      venue_name: "Grand Celebration Lawn",
      min_guests: 50,
      max_guests: 300,
      base_price_inr: 150000,
      inclusions: [],
      is_active: true,
    });
    setInclusionsText("");
    setPkgModal(true);
  };

  const openEditPkg = (p: DbPackage) => {
    setEditingPkgId(p.id);
    setPkgForm({
      category: p.category,
      title: p.title,
      venue_name: p.venue_name,
      min_guests: p.min_guests,
      max_guests: p.max_guests,
      base_price_inr: p.base_price_inr,
      inclusions: [...p.inclusions],
      is_active: p.is_active,
    });
    setInclusionsText(p.inclusions.join("\n"));
    setPkgModal(true);
  };

  const submitPkg = async (e: FormEvent) => {
    e.preventDefault();
    const inclusions = inclusionsText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    await onSavePackage({ ...pkgForm, inclusions }, editingPkgId);
    setPkgModal(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-3.5 shadow-[0_2px_14px_rgba(27,67,50,0.03)] sm:p-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setSubTab("rooms");
              setConfirmDeleteId(null);
            }}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              subTab === "rooms"
                ? "border-[#1B4332] bg-[#1B4332] text-[#FFFFFF]"
                : "border-[#E7E1D5] bg-[#FAF8F4] text-[#6E6A61] hover:border-[#B5904B] hover:text-[#2C2A26]"
            }`}
          >
            Rooms ({rooms.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setSubTab("packages");
              setConfirmDeleteId(null);
            }}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              subTab === "packages"
                ? "border-[#1B4332] bg-[#1B4332] text-[#FFFFFF]"
                : "border-[#E7E1D5] bg-[#FAF8F4] text-[#6E6A61] hover:border-[#B5904B] hover:text-[#2C2A26]"
            }`}
          >
            Event Packages ({packages.length})
          </button>
        </div>

        <button
          type="button"
          onClick={subTab === "rooms" ? openAddRoom : openAddPkg}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#1B4332] px-4 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#133024]"
        >
          <Plus className="h-4 w-4" />
          Add {subTab === "rooms" ? "Room" : "Package"}
        </button>
      </div>

      {subTab === "rooms" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {rooms.map((r) => (
            <article
              key={r.id}
              className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-5 shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-colors hover:border-[#B5904B]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-medium ${
                        r.is_active
                          ? "border border-[#C3DFCF] bg-[#ECF5F0] text-[#1B4332]"
                          : "border border-[#DFDAD0] bg-[#F2EFE9] text-[#57534E]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          r.is_active ? "bg-[#1B4332]" : "bg-[#8A8479]"
                        }`}
                      />
                      {r.is_active ? "Available to Book" : "Hidden"}
                    </span>
                    <span className="text-[11px] text-[#6E6A61] tabular-nums">
                      {r.total_units} rooms · Up to {r.max_guests} guests
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-2xl font-medium text-[#1B4332]">
                    {r.name}
                  </h4>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditRoom(r)}
                    aria-label={`Edit ${r.name}`}
                    className="rounded-lg border border-[#E7E1D5] p-2 text-[#6E6A61] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  {confirmDeleteId === r.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDeleteId(null);
                        void onDeleteRoom(r.id);
                      }}
                      className="rounded-lg border border-[#F2C9C2] bg-[#FDF0EE] px-2.5 py-1.5 text-[11px] font-medium text-[#9B3B2E]"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(r.id)}
                      aria-label={`Remove ${r.name}`}
                      className="rounded-lg border border-[#E7E1D5] p-2 text-[#6E6A61] transition-colors hover:border-[#F2C9C2] hover:bg-[#FDF0EE] hover:text-[#9B3B2E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3.5">
                <div>
                  <p className="text-[11px] text-[#6E6A61]">Price per Night</p>
                  <p className="mt-0.5 font-serif text-2xl font-medium text-[#1B4332] tabular-nums">
                    {formatINR(r.base_rate_inr)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#6E6A61]">Extra Bed Charge</p>
                  <p className="mt-0.5 font-serif text-2xl font-medium text-[#2C2A26] tabular-nums">
                    {formatINR(r.extra_bed_inr)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#6E6A61] tabular-nums">
                <span>Breakfast: +{formatINR(r.meal_plans.CP)}</span>
                <span>Half Board: +{formatINR(r.meal_plans.MAP)}</span>
                <span>All Meals: +{formatINR(r.meal_plans.AP)}</span>
                <span>Room Only: Included</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {packages.map((p) => (
            <article
              key={p.id}
              className="flex flex-col justify-between space-y-4 rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-5 shadow-[0_2px_14px_rgba(27,67,50,0.04)] transition-colors hover:border-[#B5904B]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex rounded-full border border-[#E7D8B6] bg-[#FAF6EB] px-2.5 py-0.5 text-[10.5px] font-medium text-[#8E6A28]">
                    {PACKAGE_LABELS[p.category]}
                  </span>
                  <h4 className="mt-2 font-serif text-2xl font-medium text-[#1B4332]">
                    {p.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#6E6A61] tabular-nums">
                    {p.venue_name} · {p.min_guests}–{p.max_guests} guests
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditPkg(p)}
                    aria-label={`Edit ${p.title}`}
                    className="rounded-lg border border-[#E7E1D5] p-2 text-[#6E6A61] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  {confirmDeleteId === p.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmDeleteId(null);
                        void onDeletePackage(p.id);
                      }}
                      className="rounded-lg border border-[#F2C9C2] bg-[#FDF0EE] px-2.5 py-1.5 text-[11px] font-medium text-[#9B3B2E]"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(p.id)}
                      aria-label={`Remove ${p.title}`}
                      className="rounded-lg border border-[#E7E1D5] p-2 text-[#6E6A61] transition-colors hover:border-[#F2C9C2] hover:bg-[#FDF0EE] hover:text-[#9B3B2E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F4] p-3.5">
                <p className="text-[11px] text-[#6E6A61]">Starting Package Rate</p>
                <p className="mt-0.5 font-serif text-2xl font-medium text-[#1B4332] tabular-nums">
                  {formatINR(p.base_price_inr)}
                </p>
              </div>

              {p.inclusions.length > 0 && (
                <ul className="space-y-1 text-xs text-[#2C2A26]">
                  {p.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B5904B]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Room Modal */}
      {roomModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1B241E]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={submitRoom}
            className="max-h-[90vh] w-full max-w-lg space-y-5 overflow-y-auto rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-6 text-[#2C2A26] shadow-[0_24px_60px_rgba(27,67,50,0.18)]"
          >
            <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1B4332]">
                  {editingRoomId ? "Edit Room Details" : "Add New Room"}
                </h3>
                <p className="mt-0.5 text-xs text-[#6E6A61]">
                  Set fixed nightly tariffs and guest capacity.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoomModal(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-[#6E6A61] hover:bg-[#FAF8F4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <label className="col-span-2">
                <span className="text-[11px] font-medium text-[#6E6A61]">Room Name</span>
                <input
                  required
                  value={roomForm.name}
                  onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">
                  Price per Night (₹)
                </span>
                <input
                  type="number"
                  required
                  min={0}
                  value={roomForm.base_rate_inr}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, base_rate_inr: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">
                  Extra Bed Charge (₹)
                </span>
                <input
                  type="number"
                  required
                  min={0}
                  value={roomForm.extra_bed_inr}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, extra_bed_inr: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Max Guests</span>
                <input
                  type="number"
                  required
                  min={1}
                  value={roomForm.max_guests}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, max_guests: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Total Rooms</span>
                <input
                  type="number"
                  required
                  min={0}
                  value={roomForm.total_units}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, total_units: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              {(["EP", "CP", "MAP", "AP"] as const).map((code) => (
                <label key={code}>
                  <span className="text-[11px] font-medium text-[#6E6A61]">
                    {MEAL_PLAN_LABELS[code]} (₹)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={roomForm.meal_plans[code]}
                    onChange={(e) =>
                      setRoomForm({
                        ...roomForm,
                        meal_plans: {
                          ...roomForm.meal_plans,
                          [code]: Number(e.target.value) || 0,
                        },
                      })
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                  />
                </label>
              ))}
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#2C2A26]">
              <input
                type="checkbox"
                checked={roomForm.is_active}
                onChange={(e) => setRoomForm({ ...roomForm, is_active: e.target.checked })}
                className="h-4 w-4 accent-[#1B4332]"
              />
              Available to Book (show on website)
            </label>

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setRoomModal(false)}
                className="min-h-[42px] rounded-xl border border-[#E7E1D5] px-5 text-sm font-medium text-[#6E6A61] hover:bg-[#FAF8F4]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-xl bg-[#1B4332] px-6 text-sm font-medium text-[#FFFFFF] hover:bg-[#133024]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Package Modal */}
      {pkgModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#1B241E]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={submitPkg}
            className="max-h-[90vh] w-full max-w-lg space-y-5 overflow-y-auto rounded-2xl border border-[#E7E1D5] bg-[#FFFFFF] p-6 text-[#2C2A26] shadow-[0_24px_60px_rgba(27,67,50,0.18)]"
          >
            <div className="flex items-start justify-between border-b border-[#EFEAE0] pb-4">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#1B4332]">
                  {editingPkgId ? "Edit Event Package" : "Add Event Package"}
                </h3>
                <p className="mt-0.5 text-xs text-[#6E6A61]">
                  Manage lawn weddings, receptions, and family celebration rates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPkgModal(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-[#6E6A61] hover:bg-[#FAF8F4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Occasion</span>
                <select
                  value={pkgForm.category}
                  onChange={(e) =>
                    setPkgForm({
                      ...pkgForm,
                      category: e.target.value as PackageCategory,
                    })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                >
                  {PACKAGE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {PACKAGE_LABELS[c]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">
                  Starting Rate (₹)
                </span>
                <input
                  type="number"
                  required
                  min={0}
                  value={pkgForm.base_price_inr}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, base_price_inr: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label className="col-span-2">
                <span className="text-[11px] font-medium text-[#6E6A61]">Package Title</span>
                <input
                  required
                  value={pkgForm.title}
                  onChange={(e) => setPkgForm({ ...pkgForm, title: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label className="col-span-2">
                <span className="text-[11px] font-medium text-[#6E6A61]">Venue Space</span>
                <input
                  required
                  value={pkgForm.venue_name}
                  onChange={(e) => setPkgForm({ ...pkgForm, venue_name: e.target.value })}
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Min Guests</span>
                <input
                  type="number"
                  min={1}
                  value={pkgForm.min_guests}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, min_guests: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label>
                <span className="text-[11px] font-medium text-[#6E6A61]">Max Guests</span>
                <input
                  type="number"
                  min={1}
                  value={pkgForm.max_guests}
                  onChange={(e) =>
                    setPkgForm({ ...pkgForm, max_guests: Number(e.target.value) })
                  }
                  className="mt-1 h-10 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 text-sm text-[#2C2A26] tabular-nums outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
              <label className="col-span-2">
                <span className="text-[11px] font-medium text-[#6E6A61]">
                  What&apos;s Included (one per line)
                </span>
                <textarea
                  rows={3}
                  value={inclusionsText}
                  onChange={(e) => setInclusionsText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFDAD0] bg-[#FAF8F4] px-3 py-2 text-sm text-[#2C2A26] outline-none focus:border-[#1B4332] focus:bg-[#FFFFFF]"
                />
              </label>
            </div>

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setPkgModal(false)}
                className="min-h-[42px] rounded-xl border border-[#E7E1D5] px-5 text-sm font-medium text-[#6E6A61] hover:bg-[#FAF8F4]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] rounded-xl bg-[#1B4332] px-6 text-sm font-medium text-[#FFFFFF] hover:bg-[#133024]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
