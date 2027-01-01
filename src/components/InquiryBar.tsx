import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";
import DatePickerPopover from "./DatePickerPopover";

export default function InquiryBar() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [category, setCategory] = useState("Room Stay");
  const [error, setError] = useState("");

  const handleCheckIn = (iso: string) => {
    setCheckIn(iso);
    setError("");
    if (checkOut && checkOut <= iso) {
      setCheckOut("");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!checkIn) {
      setError("Please select your arrival / event date.");
      return;
    }
    setError("");
    const message = [
      "Hello Shree Krishna Jungle Resort, I'd like to make an inquiry.",
      `Category: ${category}`,
      `Arrival / Event Date: ${checkIn}`,
      checkOut ? `Departure Date: ${checkOut}` : "",
      `Guests: ${guests}`,
    ]
      .filter(Boolean)
      .join("\n");

    const enquiryType =
      category.includes("Wedding")
        ? "wedding"
        : category.includes("Festival")
          ? "festival"
          : category.includes("Room")
            ? "room"
            : "event";

    void submitPublicEnquiry({
      enquiry_type: enquiryType,
      preferred_date: checkIn,
      guest_estimate: Number(guests) || 2,
      message,
    });

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Quick Stay and Event Inquiry"
      className="relative z-20 px-2 md:px-4"
    >
      <form
        onSubmit={handleSubmit}
        className="mx-auto grid max-w-5xl grid-cols-1 border border-[#C9963B]/55 bg-[#F5EFE4] text-left shadow-[0_28px_60px_-28px_rgba(0,0,0,0.65)] md:grid-cols-[1.15fr_1fr_1fr_0.65fr_auto] md:items-stretch"
      >
        <label className="flex flex-col justify-center px-5 py-4 border-b border-[#704E2A]/18 md:border-b-0 md:border-r md:border-[#704E2A]/18">
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
            Occasion
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1.5 min-h-[30px] w-full bg-transparent font-serif text-lg text-[#1C261F] outline-none"
          >
            <option>Room Stay</option>
            <option>Wedding / Reception</option>
            <option>Private Party / Dinner</option>
            <option>Corporate Retreat</option>
            <option>Festival Package</option>
          </select>
        </label>

        <div className="border-b border-[#704E2A]/18 md:border-b-0 md:border-r md:border-[#704E2A]/18">
          <DatePickerPopover
            label="Arrival"
            value={checkIn}
            rangeStart={checkIn}
            rangeEnd={checkOut}
            placeholder="Select date"
            onChange={handleCheckIn}
          />
        </div>

        <div className="border-b border-[#704E2A]/18 md:border-b-0 md:border-r md:border-[#704E2A]/18">
          <DatePickerPopover
            label="Departure"
            value={checkOut}
            minDate={checkIn || undefined}
            rangeStart={checkIn}
            rangeEnd={checkOut}
            placeholder="Select date"
            onChange={(iso) => {
              setCheckOut(iso);
              setError("");
            }}
          />
        </div>

        <label className="flex flex-col justify-center px-5 py-4 border-b border-[#704E2A]/18 md:border-b-0">
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
            Guests
          </span>
          <input
            type="number"
            min={1}
            max={500}
            inputMode="numeric"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-1.5 min-h-[30px] w-full bg-transparent font-serif text-lg text-[#1C261F] outline-none tabular-nums"
          />
        </label>

        <button
          type="submit"
          className="group inline-flex min-h-[56px] w-full md:w-auto items-center justify-center gap-2.5 bg-[#9E3B2B] px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF6EF] transition-colors duration-200 hover:bg-[#7E2D20]"
        >
          <span>Send Inquiry</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="mx-auto mt-3 max-w-5xl text-center text-xs font-medium text-[#E7C658]"
        >
          {error}
        </p>
      )}
    </section>
  );
}
