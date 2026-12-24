import { FormEvent, useMemo, useState } from "react";
import { Plus, Trash2, Calculator } from "lucide-react";
import {
  AdjustmentType,
  DbPackage,
  DbPricingRule,
  DbRoom,
  PricingTargetType,
} from "../lib/adminTypes";
import { DAY_LABELS, resolveEffectivePrice } from "../lib/pricingEngine";

interface PricingPathwayProps {
  rules: DbPricingRule[];
  rooms: DbRoom[];
  packages: DbPackage[];
  onSaveRule: (rule: Omit<DbPricingRule, "id">) => Promise<void>;
  onDeleteRule: (id: string) => Promise<void>;
}

export default function PricingPathway({
  rules,
  rooms,
  packages,
  onSaveRule,
  onDeleteRule,
}: PricingPathwayProps) {
  const [form, setForm] = useState<Omit<DbPricingRule, "id">>({
    target_type: "room",
    target_id: null,
    rule_name: "",
    start_date: "2026-12-20",
    end_date: "2027-01-05",
    days_of_week: [0, 1, 2, 3, 4, 5, 6],
    adjustment_type: "multiplier",
    adjustment_value: 1.2,
    priority: 30,
    is_active: true,
  });

  const [simType, setSimType] = useState<PricingTargetType>("room");
  const [simTargetId, setSimTargetId] = useState(rooms[0]?.id || "");
  const [simDate, setSimDate] = useState("2026-12-25");

  const simTargets = simType === "room" ? rooms : packages;
  const activeSimTarget =
    simTargets.find((t) => t.id === simTargetId) || simTargets[0];

  const simResult = useMemo(() => {
    if (!activeSimTarget) return null;
    const basePrice =
      simType === "room"
        ? (activeSimTarget as DbRoom).base_rate_inr
        : (activeSimTarget as DbPackage).base_price_inr;
    return resolveEffectivePrice({
      basePrice,
      targetType: simType,
      targetId: activeSimTarget.id,
      date: simDate,
      rules,
    });
  }, [activeSimTarget, simType, simDate, rules]);

  const toggleDay = (day: number) => {
    setForm((prev) => ({
      ...prev,
      days_of_week: prev.days_of_week.includes(day)
        ? prev.days_of_week.filter((d) => d !== day)
        : [...prev.days_of_week, day].sort(),
    }));
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.rule_name.trim()) return;
    await onSaveRule(form);
    setForm({ ...form, rule_name: "" });
  };

  return (
    <div className="space-y-8">
      {/* Live Price Simulator */}
      <div className="rounded-2xl border border-[#BE123C]/30 bg-[#DDD1BC] p-6 shadow-[0_0_40px_-20px_rgba(251,113,133,0.45)]">
        <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-[#BE123C]">
          <Calculator className="h-3.5 w-3.5" /> Live Dynamic Price Simulator
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4 items-end">
          <label className="text-xs">
            <span className="text-[10px] uppercase text-[#5C554C]">Target Type</span>
            <select
              value={simType}
              onChange={(e) => {
                const t = e.target.value as PricingTargetType;
                setSimType(t);
                setSimTargetId(t === "room" ? rooms[0]?.id || "" : packages[0]?.id || "");
              }}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#F3ECE0] px-3 py-2 text-[#1F2A24] hover:border-[#BE123C]/60"
            >
              <option value="room">Room</option>
              <option value="package">Package</option>
            </select>
          </label>

          <label className="text-xs">
            <span className="text-[10px] uppercase text-[#5C554C]">Target</span>
            <select
              value={activeSimTarget?.id || ""}
              onChange={(e) => setSimTargetId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#F3ECE0] px-3 py-2 text-[#1F2A24] hover:border-[#BE123C]/60"
            >
              {simTargets.map((t) => (
                <option key={t.id} value={t.id}>
                  {"name" in t ? t.name : t.title}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs">
            <span className="text-[10px] uppercase text-[#5C554C]">Check Date</span>
            <input
              type="date"
              value={simDate}
              onChange={(e) => setSimDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#F3ECE0] px-3 py-2 text-[#1F2A24] tabular-nums hover:border-[#BE123C]/60"
            />
          </label>

          {simResult && (
            <div className="rounded-xl border border-[#BE123C]/40 bg-[#BE123C]/10 px-4 py-2.5">
              <div className="text-[10px] uppercase tracking-wider text-[#BE123C]">
                {DAY_LABELS[simResult.dayOfWeek]} · Effective Rate
              </div>
              <div className="font-serif text-2xl text-[#1F2A24] tabular-nums">
                ₹{simResult.effectivePrice.toLocaleString("en-IN")}
                <span className="ml-2 font-sans text-[11px] text-[#5C554C]">
                  (base ₹{simResult.basePrice.toLocaleString("en-IN")})
                </span>
              </div>
              <div className="text-[10px] text-[#3E463F] truncate">
                {simResult.appliedRule ? `Rule: ${simResult.appliedRule.rule_name}` : "No rule matched (base rate)"}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Rule Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-6 space-y-4"
      >
        <h3 className="font-serif text-2xl text-[#1F2A24]">Create Pricing Rule</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <label className="lg:col-span-2">
            <span className="text-[10px] uppercase text-[#5C554C]">Rule Name</span>
            <input
              required
              placeholder="e.g. Diwali Peak Multiplier"
              value={form.rule_name}
              onChange={(e) => setForm({ ...form, rule_name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] outline-none focus:border-[#BE123C]"
            />
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">Target Type</span>
            <select
              value={form.target_type}
              onChange={(e) =>
                setForm({ ...form, target_type: e.target.value as PricingTargetType, target_id: null })
              }
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]"
            >
              <option value="room">room</option>
              <option value="package">package</option>
            </select>
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">Priority (higher wins)</span>
            <input
              type="number"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: Number(e.target.value) || 0 })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums"
            />
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">Start Date</span>
            <input
              type="date"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums"
            />
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">End Date</span>
            <input
              type="date"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums"
            />
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">Adjustment Type</span>
            <select
              value={form.adjustment_type}
              onChange={(e) => setForm({ ...form, adjustment_type: e.target.value as AdjustmentType })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24]"
            >
              <option value="multiplier">multiplier (e.g. 1.25)</option>
              <option value="flat_add">flat_add (e.g. 500 or -400)</option>
              <option value="override_price">override_price (₹)</option>
            </select>
          </label>
          <label>
            <span className="text-[10px] uppercase text-[#5C554C]">Adjustment Value</span>
            <input
              type="number"
              step="0.01"
              value={form.adjustment_value}
              onChange={(e) => setForm({ ...form, adjustment_value: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-3 py-2 text-[#1F2A24] tabular-nums"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {DAY_LABELS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => toggleDay(idx)}
                className={`rounded-md border px-2.5 py-1 text-[11px] transition-all duration-[180ms] ${
                  form.days_of_week.includes(idx)
                    ? "border-[#BE123C]/60 bg-[#BE123C]/15 text-[#BE123C]"
                    : "border-[#704E2A]/28 text-[#5C554C] hover:border-[#BE123C]/40"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#BE123C]/60 bg-[#BE123C]/15 px-5 py-2 text-xs font-semibold text-[#BE123C] transition-all duration-[180ms] hover:bg-[#BE123C] hover:text-[#FAF6EF]"
          >
            <Plus className="h-3.5 w-3.5" /> Add Rule
          </button>
        </div>
      </form>

      {/* Active Rules List */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className="flex items-start justify-between gap-3 rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-4 transition-all duration-[180ms] hover:border-[#BE123C]/50"
          >
            <div className="space-y-1 text-xs">
              <div className="font-medium text-[#1F2A24]">
                {rule.rule_name}{" "}
                <span className="ml-1 rounded-full border border-[#BE123C]/35 bg-[#BE123C]/10 px-2 py-0.5 text-[10px] text-[#BE123C] tabular-nums">
                  P{rule.priority}
                </span>
              </div>
              <div className="text-[#5C554C] tabular-nums">
                {rule.target_type} · {rule.start_date} → {rule.end_date}
              </div>
              <div className="text-[#3E463F] tabular-nums">
                <strong>{rule.adjustment_type}</strong>: {rule.adjustment_value} · Days:{" "}
                {rule.days_of_week.map((d) => DAY_LABELS[d]).join(", ")}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onDeleteRule(rule.id)}
              className="rounded-md p-1.5 text-[#5C554C] transition-colors duration-[180ms] hover:bg-[#BE123C]/15 hover:text-[#BE123C]"
              aria-label="Delete rule"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
