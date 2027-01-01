import { useMemo, useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import { DbEnquiry, EnquiryStatus, EnquiryType } from "../lib/adminTypes";
import { buildWhatsAppUrl } from "../data/resort";

const ENQUIRY_STATUSES: EnquiryStatus[] = ["new", "quoted", "follow_up", "converted", "closed"];
const ENQUIRY_TYPES: EnquiryType[] = ["room", "wedding", "event", "festival", "general"];

interface EnquiriesPipelineProps {
  enquiries: DbEnquiry[];
  onUpdateEnquiry: (
    id: string,
    patch: Partial<Pick<DbEnquiry, "status" | "assigned_quote_inr">>
  ) => Promise<void>;
}

export default function EnquiriesPipeline({
  enquiries,
  onUpdateEnquiry,
}: EnquiriesPipelineProps) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (typeFilter !== "all" && e.enquiry_type !== typeFilter) return false;
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        (e.message || "").toLowerCase().includes(q)
      );
    });
  }, [enquiries, search, typeFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C554C]/60" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search enquiries..."
            className="w-full rounded-lg border border-white/[0.1] bg-[#F3ECE0] py-2 pl-9 pr-3 text-xs text-[#1F2A24] outline-none focus:border-[#0369A1]"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border border-white/[0.1] bg-[#F3ECE0] px-3 py-2 text-xs text-[#1F2A24] hover:border-[#0369A1]/60"
        >
          <option value="all">All Types</option>
          {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-white/[0.1] bg-[#F3ECE0] px-3 py-2 text-xs text-[#1F2A24] hover:border-[#0369A1]/60"
        >
          <option value="all">All Statuses</option>
          {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map((enq) => {
          const replyMessage = [
            `Namaste ${enq.name}, thank you for contacting Shree Krishna Jungle Resort, Khajuraho regarding your ${enq.enquiry_type} enquiry.`,
            enq.preferred_date ? `Preferred date: ${enq.preferred_date}` : "",
            `Guests: ${enq.guest_estimate}`,
            enq.assigned_quote_inr
              ? `Our indicative quotation is ₹${Number(enq.assigned_quote_inr).toLocaleString("en-IN")}.`
              : "",
            "Please let us know a good time to confirm your requirements!",
          ]
            .filter(Boolean)
            .join("\n");

          return (
            <article
              key={enq.id}
              className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between transition-all duration-[180ms] hover:border-[#0369A1]/45"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#0369A1]/35 bg-[#0369A1]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#0369A1]">
                    {enq.enquiry_type}
                  </span>
                  <span className="font-serif text-xl text-[#1F2A24]">{enq.name}</span>
                  <span className="text-xs text-[#5C554C] tabular-nums">{enq.phone}</span>
                </div>
                <p className="text-xs text-[#3E463F]">{enq.message || "No notes provided."}</p>
                <p className="text-[11px] text-[#5C554C] tabular-nums">
                  Date: {enq.preferred_date || "Flexible"} · Guests: {enq.guest_estimate}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="text-[10px] uppercase text-[#5C554C]">
                  Quote (₹)
                  <input
                    type="number"
                    min={0}
                    defaultValue={enq.assigned_quote_inr ?? ""}
                    onBlur={(e) => {
                      const val = e.target.value === "" ? null : Number(e.target.value);
                      if (val !== enq.assigned_quote_inr) {
                        onUpdateEnquiry(enq.id, { assigned_quote_inr: val });
                      }
                    }}
                    className="mt-1 block w-28 rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-2.5 py-1.5 text-xs text-[#1F2A24] tabular-nums focus:border-[#0369A1] outline-none"
                  />
                </label>

                <label className="text-[10px] uppercase text-[#5C554C]">
                  Status
                  <select
                    value={enq.status}
                    onChange={(e) =>
                      onUpdateEnquiry(enq.id, { status: e.target.value as EnquiryStatus })
                    }
                    className="mt-1 block rounded-lg border border-[#704E2A]/28 bg-[#E8DFD0] px-2.5 py-1.5 text-xs text-[#1F2A24] hover:border-[#0369A1]/60"
                  >
                    {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>

                <a
                  href={buildWhatsAppUrl(replyMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 md:mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#0369A1]/50 bg-[#0369A1]/15 px-4 py-2 text-[11px] font-medium text-[#0369A1] transition-all duration-[180ms] hover:bg-[#0369A1] hover:text-[#FAF6EF]"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Reply
                </a>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <p className="rounded-2xl border border-[#704E2A]/20 bg-[#F3ECE0] py-10 text-center text-sm text-[#5C554C]">
            No enquiries match the selected filters.
          </p>
        )}
      </div>
    </div>
  );
}
