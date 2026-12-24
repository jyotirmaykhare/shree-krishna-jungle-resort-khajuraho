import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAY_HEADERS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toIsoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDisplay(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface DatePickerPopoverProps {
  label: string;
  value: string;
  minDate?: string;
  rangeStart?: string;
  rangeEnd?: string;
  placeholder?: string;
  onChange: (isoDate: string) => void;
}

export default function DatePickerPopover({
  label,
  value,
  minDate,
  rangeStart,
  rangeEnd,
  placeholder = "Add date",
  onChange,
}: DatePickerPopoverProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = toIsoDate(today);
  const effectiveMin = minDate && minDate > todayIso ? minDate : todayIso;

  const initialDate = value
    ? new Date(`${value}T12:00:00`)
    : effectiveMin
      ? new Date(`${effectiveMin}T12:00:00`)
      : today;

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const canGoPrev =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  return (
    <div ref={containerRef} className="relative h-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-full w-full flex-col justify-center px-5 py-4 text-left transition-colors hover:bg-[#E8DFD0]/55"
      >
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
          <CalendarDays className="h-3 w-3" />
          {label}
        </span>
        <span
          className={`mt-1.5 text-sm tabular-nums ${
            value ? "font-medium text-[#1C261F]" : "text-[#53493E]/70"
          }`}
        >
          {value ? formatDisplay(value) : placeholder}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`Select ${label} date`}
          className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-[90] md:absolute md:inset-x-auto md:left-0 md:top-full md:mt-2 md:translate-y-0 w-auto md:w-[300px] border border-[#704E2A]/30 bg-[#FAF6EF] p-4 shadow-[0_24px_55px_-16px_rgba(28,38,31,0.45)]"
        >
          {/* Month Header */}
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              disabled={!canGoPrev}
              onClick={prevMonth}
              aria-label="Previous month"
              className="rounded-full p-1.5 text-[#1C261F] transition-colors hover:bg-[#E8DFD0] disabled:opacity-25"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-serif text-lg font-medium text-[#1C261F]">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="rounded-full p-1.5 text-[#1C261F] transition-colors hover:bg-[#E8DFD0]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Weekday Row */}
          <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-semibold uppercase tracking-wider text-[#53493E]">
            {DAY_HEADERS.map((d) => (
              <span key={d} className="py-1">
                {d}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-y-1 text-center text-xs tabular-nums">
            {cells.map((day, idx) => {
              if (!day) return <span key={`e-${idx}`} />;
              const iso = toIsoDate(new Date(viewYear, viewMonth, day));
              const isDisabled = iso < effectiveMin;
              const isSelected = iso === value;
              const isToday = iso === todayIso;
              const inRange =
                rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                    isSelected
                      ? "bg-[#9E3B2B] font-semibold text-[#FAF6EF]"
                      : inRange
                        ? "bg-[#E8DFD0] text-[#1C261F]"
                        : isToday
                          ? "border border-[#9C6B21] font-semibold text-[#9C6B21] hover:bg-[#E8DFD0]"
                          : isDisabled
                            ? "cursor-not-allowed text-[#53493E]/30"
                            : "text-[#1C261F] hover:bg-[#E8DFD0]"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
