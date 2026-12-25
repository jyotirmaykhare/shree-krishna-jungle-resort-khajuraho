import { FormEvent, useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { DbPackage, DbRoom, PackageCategory } from "../lib/adminTypes";

const PACKAGE_CATEGORIES: PackageCategory[] = [
  "wedding",
  "reception",
  "birthday",
  "anniversary",
  "corporate",
  "festival",
];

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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setSubTab("rooms")}
            className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-[180ms] ${
              subTab === "rooms"
                ? "border-[#B45309]/60 bg-[#B45309]/15 text-[#B45309]"
                : "border-[#704E2A]/28 text-[#5C554C] hover:border-[#B45309]/50 hover:text-[#B45309]"
            }`}
          >
            Rooms &amp; Rates ({rooms.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("packages")}
            className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all duration-[180ms] ${
              subTab === "packages"
                ? "border-[#7E22CE]/60 bg-[#7E22CE]/15 text-[#7E22CE]"
                : "border-[#704E2A]/28 text-[#5C554C] hover:border-[#7E22CE]/50 hover:text-[#7E22CE]"
            }`}
          >
            Packages ({packages.length})
          </button>
        </div>

        <button
          type="button"
          onClick={subTab === "rooms" ? openAddRoom : openAddPkg}
          className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-[180ms] ${
            subTab === "rooms"
              ? "border-[#A84332]/60 bg-[#A84332]/15 text-[#A84332] hover:bg-[#A84332] hover:text-[#FAF6EF]"
              : "border-[#7E22CE]/60 bg-[#7E22CE]/15 text-[#7E22CE] hover:bg-[#7E22CE] hover:text-[#FAF6EF]"
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
          Add {subTab === "rooms" ? "Room" : "Package"}
        </button>
      </div>

      {subTab === "rooms" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {rooms.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 space-y-3 transition-all duration-[180ms] hover:border-[#A84332]/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-serif text-2xl text-[#1F2A24]">{r.name}</h4>
                  <p className="text-[11px] text-[#5C554C] tabular-nums">
                    <code className="text-[#A84332]">{r.slug}</code> · {r.total_units} units · max {r.max_guests} guests
                  </p>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => openEditRoom(r)}
                    className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#A84332]/15 hover:text-[#A84332]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRoom(r.id)}
                    className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#BE123C]/15 hover:text-[#BE123C]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-[#3E463F] tabular-nums">
                <span>Base: <strong className="text-[#A84332]">₹{r.base_rate_inr.toLocaleString("en-IN")}</strong></span>
                <span>Extra bed: <strong>₹{r.extra_bed_inr}</strong></span>
                <span className={r.is_active ? "text-[#0F766E]" : "text-[#5C554C]/60"}>
                  {r.is_active ? "Active" : "Hidden"}
                </span>
              </div>
              <div className="text-[11px] text-[#5C554C] tabular-nums">
                EP ₹{r.meal_plans.EP} · CP ₹{r.meal_plans.CP} · MAP ₹{r.meal_plans.MAP} · AP ₹{r.meal_plans.AP}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {packages.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 space-y-3 transition-all duration-[180ms] hover:border-[#7E22CE]/50"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#7E22CE]">
                    {p.category}
                  </span>
                  <h4 className="font-serif text-2xl text-[#1F2A24]">{p.title}</h4>
                  <p className="text-xs text-[#5C554C] tabular-nums">
                    {p.venue_name} · {p.min_guests}–{p.max_guests} guests
                  </p>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => openEditPkg(p)}
                    className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#7E22CE]/15 hover:text-[#7E22CE]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePackage(p.id)}
                    className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#BE123C]/15 hover:text-[#BE123C]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="font-serif text-2xl text-[#7E22CE] tabular-nums">
                ₹{p.base_price_inr.toLocaleString("en-IN")}
              </p>
              <ul className="list-disc pl-4 text-[11px] text-[#3E463F] space-y-0.5">
                {p.inclusions.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Room Modal */}
      {roomModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A241E]/65 p-4 backdrop-blur-sm">
          <form onSubmit={submitRoom} className="w-full max-w-lg rounded-2xl dark-glass p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-2xl text-[#1F2A24]">{editingRoomId ? "Edit Room" : "Add Room"}</h3>
              <button type="button" onClick={() => setRoomModal(false)} className="text-[#5C554C] hover:text-[#1F2A24]"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="col-span-2">
                <span className="text-[10px] uppercase text-[#5C554C]">Name</span>
                <input required value={roomForm.name} onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Base Rate (₹)</span>
                <input type="number" required min={0} value={roomForm.base_rate_inr} onChange={(e) => setRoomForm({ ...roomForm, base_rate_inr: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Extra Bed (₹)</span>
                <input type="number" required min={0} value={roomForm.extra_bed_inr} onChange={(e) => setRoomForm({ ...roomForm, extra_bed_inr: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Max Guests</span>
                <input type="number" required min={1} value={roomForm.max_guests} onChange={(e) => setRoomForm({ ...roomForm, max_guests: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Total Units</span>
                <input type="number" required min={0} value={roomForm.total_units} onChange={(e) => setRoomForm({ ...roomForm, total_units: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              {(["EP", "CP", "MAP", "AP"] as const).map((code) => (
                <label key={code}>
                  <span className="text-[10px] uppercase text-[#5C554C]">{code} Supplement (₹)</span>
                  <input
                    type="number"
                    min={0}
                    value={roomForm.meal_plans[code]}
                    onChange={(e) =>
                      setRoomForm({
                        ...roomForm,
                        meal_plans: { ...roomForm.meal_plans, [code]: Number(e.target.value) || 0 },
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums"
                  />
                </label>
              ))}
            </div>
            <label className="flex items-center gap-2 text-xs text-[#3E463F]">
              <input type="checkbox" checked={roomForm.is_active} onChange={(e) => setRoomForm({ ...roomForm, is_active: e.target.checked })} className="accent-[#A84332]" />
              Active (visible on public catalog)
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setRoomModal(false)} className="rounded-full border border-[#704E2A]/35 px-5 py-2 text-xs text-[#5C554C]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#A84332] px-6 py-2 text-xs font-semibold text-[#FAF6EF]">Save Room</button>
            </div>
          </form>
        </div>
      )}

      {/* Package Modal */}
      {pkgModal && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1A241E]/65 p-4 backdrop-blur-sm">
          <form onSubmit={submitPkg} className="w-full max-w-lg rounded-2xl dark-glass p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-2xl text-[#1F2A24]">{editingPkgId ? "Edit Package" : "Add Package"}</h3>
              <button type="button" onClick={() => setPkgModal(false)} className="text-[#5C554C] hover:text-[#1F2A24]"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Category</span>
                <select value={pkgForm.category} onChange={(e) => setPkgForm({ ...pkgForm, category: e.target.value as PackageCategory })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]">
                  {PACKAGE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Base Price (₹)</span>
                <input type="number" required min={0} value={pkgForm.base_price_inr} onChange={(e) => setPkgForm({ ...pkgForm, base_price_inr: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label className="col-span-2">
                <span className="text-[10px] uppercase text-[#5C554C]">Title</span>
                <input required value={pkgForm.title} onChange={(e) => setPkgForm({ ...pkgForm, title: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label className="col-span-2">
                <span className="text-[10px] uppercase text-[#5C554C]">Venue Name</span>
                <input required value={pkgForm.venue_name} onChange={(e) => setPkgForm({ ...pkgForm, venue_name: e.target.value })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Min Guests</span>
                <input type="number" min={1} value={pkgForm.min_guests} onChange={(e) => setPkgForm({ ...pkgForm, min_guests: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label>
                <span className="text-[10px] uppercase text-[#5C554C]">Max Guests</span>
                <input type="number" min={1} value={pkgForm.max_guests} onChange={(e) => setPkgForm({ ...pkgForm, max_guests: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums" />
              </label>
              <label className="col-span-2">
                <span className="text-[10px] uppercase text-[#5C554C]">Inclusions (one per line)</span>
                <textarea rows={3} value={inclusionsText} onChange={(e) => setInclusionsText(e.target.value)} className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]" />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPkgModal(false)} className="rounded-full border border-[#704E2A]/35 px-5 py-2 text-xs text-[#5C554C]">Cancel</button>
              <button type="submit" className="rounded-full bg-[#7E22CE] px-6 py-2 text-xs font-semibold text-[#FAF6EF]">Save Package</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
