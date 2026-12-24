import { FormEvent, useState } from "react";
import { Plus, ShieldCheck, Trash2, UserCheck, UserX } from "lucide-react";
import { DbStaffMember, StaffRole } from "../lib/adminTypes";

interface StaffAccessManagerProps {
  staff: DbStaffMember[];
  onSaveStaff: (member: Omit<DbStaffMember, "id" | "created_at">) => Promise<void>;
  onToggleActive: (id: string, is_active: boolean) => Promise<void>;
  onDeleteStaff: (id: string) => Promise<void>;
}

export default function StaffAccessManager({
  staff,
  onSaveStaff,
  onToggleActive,
  onDeleteStaff,
}: StaffAccessManagerProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91");
  const [role, setRole] = useState<StaffRole>("admin");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const normalizedPhone = phone.trim().startsWith("+") ? phone.trim() : `+${phone.trim()}`;
    if (!/^\+[1-9][0-9]{6,14}$/.test(normalizedPhone)) {
      setError("Phone must be valid E.164 format, e.g. +919685032985.");
      return;
    }
    await onSaveStaff({
      email: email.trim().toLowerCase(),
      phone: normalizedPhone,
      role,
      is_active: true,
    });
    setEmail("");
    setPhone("+91");
    setRole("admin");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-6">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E3B2B]">
          <ShieldCheck className="h-3.5 w-3.5" /> Add Allowlisted Staff Account
        </div>
        <p className="mt-1 text-xs text-[#53493E]">
          Only active email/phone pairs in <code>staff_allowlist</code> pass{" "}
          <code>public.is_staff()</code> RLS policies and can sign in via OTP.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.4fr_1fr_0.75fr_auto] items-end"
        >
          <label className="text-xs">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#53493E]">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="manager@shrikrishnajungleresort.com"
              className="mt-1 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-3 py-2 text-xs text-[#1C261F] outline-none focus:border-[#0F766E]"
            />
          </label>
          <label className="text-xs">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#53493E]">Phone (E.164)</span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+916232781184"
              className="mt-1 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-3 py-2 text-xs text-[#1C261F] tabular-nums outline-none focus:border-[#0369A1]"
            />
          </label>
          <label className="text-xs">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#53493E]">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as StaffRole)}
              className="mt-1 w-full rounded-lg border border-[#704E2A]/25 bg-[#FAF6EF] px-3 py-2 text-xs text-[#1C261F]"
            >
              <option value="admin">admin</option>
              <option value="developer">developer</option>
            </select>
          </label>
          <button
            type="submit"
            className="inline-flex h-[34px] items-center justify-center gap-1.5 rounded-lg bg-[#9E3B2B] px-5 text-xs font-semibold text-[#FAF6EF] transition-colors hover:bg-[#822F22]"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </form>
        {error && <p className="mt-2 text-xs text-[#BE123C]">{error}</p>}
      </div>

      {/* Staff Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#704E2A]/18 bg-[#DDD1BC] text-[10px] uppercase tracking-[0.2em] text-[#53493E]">
            <tr>
              <th className="px-4 py-3.5">Email</th>
              <th className="px-4 py-3.5">Phone (E.164)</th>
              <th className="px-4 py-3.5">Role</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#704E2A]/15">
            {staff.map((m) => (
              <tr key={m.id} className="hover:bg-[#E8DFD0]/70 transition-colors">
                <td className="px-4 py-3.5 font-medium text-[#1C261F]">{m.email}</td>
                <td className="px-4 py-3.5 text-[#53493E] tabular-nums">{m.phone}</td>
                <td className="px-4 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      m.role === "developer"
                        ? "bg-[#7E22CE]/15 text-[#7E22CE]"
                        : "bg-[#B45309]/15 text-[#B45309]"
                    }`}
                  >
                    {m.role}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`text-xs font-medium ${
                      m.is_active ? "text-[#0F766E]" : "text-[#BE123C]"
                    }`}
                  >
                    {m.is_active ? "Active" : "Deactivated"}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-right space-x-1 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => onToggleActive(m.id, !m.is_active)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#704E2A]/25 px-2.5 py-1 text-[10px] font-medium text-[#1C261F] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                  >
                    {m.is_active ? (
                      <>
                        <UserX className="h-3 w-3" /> Disable
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-3 w-3" /> Enable
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteStaff(m.id)}
                    aria-label={`Remove ${m.email}`}
                    className="rounded-md p-1.5 text-[#53493E] hover:bg-[#BE123C]/12 hover:text-[#BE123C] transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
