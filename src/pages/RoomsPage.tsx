import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, BedDouble, Check, MessageCircle, Printer, Users } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import DatePickerPopover from "../components/DatePickerPopover";
import { MEAL_PLANS, MealPlanCode, ROOMS } from "../data/rooms";
import { buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";

const FILTER_TABS = ["All", "Duplex", "Suite"] as const;

const MEAL_PLAN_DISPLAY: Record<MealPlanCode, string> = {
  EP: "Room Only",
  CP: "With Breakfast",
  MAP: "Breakfast & Dinner",
  AP: "All Meals",
};

export default function RoomsPage() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]>("All");
  const [selectedRoomId, setSelectedRoomId] = useState(ROOMS[0].id);
  const [mealPlan, setMealPlan] = useState<MealPlanCode>("CP");
  const [extraBed, setExtraBed] = useState(false);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [roomsCount, setRoomsCount] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");

  const filteredRooms = useMemo(
    () => (filter === "All" ? ROOMS : ROOMS.filter((r) => r.category === filter)),
    [filter]
  );

  const selectedRoom = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];
  const activeMeal = MEAL_PLANS.find((m) => m.code === mealPlan) || MEAL_PLANS[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const diff = (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24);
    return diff >= 1 ? Math.round(diff) : 1;
  }, [checkIn, checkOut]);

  const roomSubtotal = selectedRoom.baseTariff * roomsCount * nights;
  const mealSubtotal = activeMeal.supplementPerGuestPerNight * guests * nights;
  const extraBedSubtotal = extraBed ? selectedRoom.extraBedTariff * roomsCount * nights : 0;
  const estimatedTotal = roomSubtotal + mealSubtotal + extraBedSubtotal;

  const inquiryText = [
    "Hello Shree Krishna Jungle Resort, I'd like to request a reservation inquiry (no online payment).",
    guestName ? `Name: ${guestName}` : "",
    guestPhone ? `Phone: ${guestPhone}` : "",
    `Room: ${selectedRoom.name} (${roomsCount} room${roomsCount > 1 ? "s" : ""})`,
    `Meal Plan: ${MEAL_PLAN_DISPLAY[activeMeal.code]} (${activeMeal.code})`,
    `Extra Bed: ${extraBed ? "Yes" : "No"}`,
    checkIn ? `Check-in: ${checkIn}` : "",
    checkOut ? `Check-out: ${checkOut}` : "",
    `Nights: ${nights} · Guests: ${guests}`,
    `Estimated Stay Summary: ₹${estimatedTotal.toLocaleString("en-IN")} (indicative)`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleRequestReservation = () => {
    void submitPublicEnquiry({
      enquiry_type: "room",
      name: guestName,
      phone: guestPhone,
      preferred_date: checkIn,
      guest_estimate: guests,
      message: inquiryText,
      assigned_quote_inr: estimatedTotal,
    });
    window.open(buildWhatsAppUrl(inquiryText), "_blank", "noopener,noreferrer");
  };

  const scrollToEstimator = () => {
    document.getElementById("stay-summary")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEO
        title="Luxury Rooms & Cottages Near Khajuraho | Shree Krishna Jungle Resort"
        description="Explore Cottage Duplex Non-Standard (₹2,000), Cottage Duplex Room (₹2,500), Cottage Duplex Non-Standard Suite (₹5,500), and Cottage Duplex Suite (₹6,000) at Shree Krishna Jungle Resort, Khajuraho."
        path="/rooms"
      />

      <PageHero
        eyebrow="Accommodations"
        title="Cottage Duplex Rooms & Suites"
        subtitle="Filter room categories, choose your preferred meal plan, and preview an indicative stay summary — no online payment required."
        image="/media/resort/room-cottage-canopy.jpg"
      />

      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10 pb-28 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          {/* Category Filters */}
          <div className="mb-12 flex flex-wrap gap-2.5 print:hidden">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`min-h-[44px] border px-6 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  filter === tab
                    ? "border-[#9E3B2B] bg-[#9E3B2B] font-semibold text-[#FAF6EF]"
                    : "border-[#704E2A]/28 bg-[#F3ECE0] text-[#53493E] hover:border-[#9E3B2B] hover:text-[#9E3B2B]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
            {/* Room Cards */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-1">
              {filteredRooms.map((room) => {
                const isSelected = room.id === selectedRoomId;
                return (
                  <article
                    key={room.id}
                    className={`grid grid-cols-1 overflow-hidden border bg-[#F3ECE0] transition-colors md:grid-cols-[1fr_1.2fr] ${
                      isSelected
                        ? "border-[#9C6B21] shadow-[0_22px_50px_-24px_rgba(28,38,31,0.3)]"
                        : "border-[#704E2A]/22 hover:border-[#9C6B21]/60"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#1C261F] md:aspect-auto">
                      <img
                        src={room.image}
                        alt={room.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                          <div className="min-w-0">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
                              {room.category}
                            </span>
                            <h2 className="mt-1 font-serif text-2xl leading-tight text-[#1C261F] sm:text-3xl">
                              {room.name}
                            </h2>
                          </div>
                          <div className="shrink-0 sm:text-right">
                            <span className="font-serif text-2xl text-[#9E3B2B] tabular-nums">
                              ₹{room.baseTariff.toLocaleString("en-IN")}
                            </span>
                            <span className="ml-1.5 inline text-[10px] uppercase tracking-[0.16em] text-[#53493E] sm:ml-0 sm:block">
                              / night base
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 text-sm font-light leading-relaxed text-[#53493E]">
                          {room.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#53493E]">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-[#9C6B21]" /> Up to {room.maxGuests} guests
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="h-3.5 w-3.5 text-[#9C6B21]" /> {room.bedType} · {room.size}
                          </span>
                        </div>

                        <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-[#1C261F]/85">
                          {room.amenities.map((a) => (
                            <li key={a} className="inline-flex items-center gap-1.5">
                              <Check className="h-3 w-3 shrink-0 text-[#9C6B21]" /> {a}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#704E2A]/20 pt-4 print:hidden">
                        <span className="text-[11px] text-[#53493E]">
                          Extra bed: ₹{room.extraBedTariff}/night
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`min-h-[44px] px-5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                            isSelected
                              ? "bg-[#9C6B21] text-[#FAF6EF]"
                              : "bg-[#1C261F] text-[#FAF6EF] hover:bg-[#9E3B2B]"
                          }`}
                        >
                          {isSelected ? "Selected" : "Select Room"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Live Estimated Stay Summary & Request Reservation */}
            <aside
              id="stay-summary"
              className="scroll-mt-24 border border-[#704E2A]/25 bg-[#F3ECE0] p-6 shadow-[0_24px_55px_-28px_rgba(28,38,31,0.3)] md:p-7 lg:sticky lg:top-24"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9E3B2B]">
                Estimated Stay Summary
              </p>
              <h3 className="mt-1 font-serif text-3xl text-[#1C261F]">
                {selectedRoom.name}
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                {/* Branded DatePickerPopover Row */}
                <div className="grid grid-cols-1 border border-[#704E2A]/25 bg-[#E8DFD0]/55 sm:grid-cols-2 sm:divide-x sm:divide-[#704E2A]/20">
                  <div className="border-b border-[#704E2A]/20 sm:border-b-0">
                    <DatePickerPopover
                      label="Check-in"
                      value={checkIn}
                      rangeStart={checkIn}
                      rangeEnd={checkOut}
                      placeholder="Select date"
                      onChange={(iso) => {
                        setCheckIn(iso);
                        if (checkOut && checkOut <= iso) setCheckOut("");
                      }}
                    />
                  </div>
                  <DatePickerPopover
                    label="Check-out"
                    value={checkOut}
                    minDate={checkIn || undefined}
                    rangeStart={checkIn}
                    rangeEnd={checkOut}
                    placeholder="Select date"
                    onChange={setCheckOut}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                      Guests
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      inputMode="numeric"
                      value={guests}
                      onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2 text-base tabular-nums outline-none focus:border-[#9E3B2B] sm:text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                      Rooms
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      inputMode="numeric"
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2 text-base tabular-nums outline-none focus:border-[#9E3B2B] sm:text-sm"
                    />
                  </label>
                </div>

                {/* Plain-English Meal Plan Selector */}
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                    Meal Plan
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {MEAL_PLANS.map((plan) => (
                      <button
                        key={plan.code}
                        type="button"
                        onClick={() => setMealPlan(plan.code)}
                        className={`min-h-[54px] border px-3 py-2 text-left text-xs transition-colors ${
                          mealPlan === plan.code
                            ? "border-[#9C6B21] bg-[#9C6B21]/14 font-medium text-[#1C261F]"
                            : "border-[#704E2A]/25 bg-[#FAF6EF] text-[#53493E] hover:border-[#1C261F]/40"
                        }`}
                      >
                        <span className="block font-medium text-[#1C261F]">
                          {MEAL_PLAN_DISPLAY[plan.code]}
                        </span>
                        <span className="mt-0.5 block text-[10px] text-[#53493E] tabular-nums">
                          {plan.supplementPerGuestPerNight === 0
                            ? "Included"
                            : `+₹${plan.supplementPerGuestPerNight}/guest`}
                          {" · "}({plan.code})
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#53493E]">{activeMeal.description}</p>
                </div>

                {/* Extra Bed Toggle */}
                <label className="flex min-h-[44px] cursor-pointer items-center justify-between border border-[#704E2A]/25 bg-[#FAF6EF] px-3.5 py-2.5">
                  <span className="text-xs text-[#1C261F]">
                    Add Extra Bed (+₹{selectedRoom.extraBedTariff}/room/night)
                  </span>
                  <input
                    type="checkbox"
                    checked={extraBed}
                    onChange={(e) => setExtraBed(e.target.checked)}
                    className="h-4 w-4 accent-[#9E3B2B]"
                  />
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 print:hidden">
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      placeholder="Full name"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2 text-base outline-none focus:border-[#9E3B2B] sm:text-sm"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      placeholder="+91"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2 text-base tabular-nums outline-none focus:border-[#9E3B2B] sm:text-sm"
                    />
                  </label>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 space-y-2 border-t border-[#704E2A]/25 pt-4 text-xs text-[#53493E]">
                <div className="flex justify-between">
                  <span>
                    Room ({roomsCount} × {nights} night{nights > 1 ? "s" : ""})
                  </span>
                  <span className="tabular-nums">₹{roomSubtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    {MEAL_PLAN_DISPLAY[activeMeal.code]} ({guests} guest{guests > 1 ? "s" : ""})
                  </span>
                  <span className="tabular-nums">₹{mealSubtotal.toLocaleString("en-IN")}</span>
                </div>
                {extraBed && (
                  <div className="flex justify-between">
                    <span>Extra Bed</span>
                    <span className="tabular-nums">₹{extraBedSubtotal.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#704E2A]/25 pt-3 text-base font-medium text-[#1C261F]">
                  <span>Indicative Total</span>
                  <span className="font-serif text-2xl text-[#9E3B2B] tabular-nums">
                    ₹{estimatedTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#53493E]">
                  Check-in <strong>12:00 PM</strong> · Check-out <strong>11:00 AM</strong>.{" "}
                  <Link
                    to="/about#cancellation-policy"
                    className="underline underline-offset-2 hover:text-[#9E3B2B]"
                  >
                    Cancellation Policy
                  </Link>
                </p>
                <p className="text-[10px] text-[#53493E]/80">
                  No online payment is charged. Final availability is confirmed directly via WhatsApp or phone.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleRequestReservation}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#1C261F] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Request via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#704E2A]/35 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#1C261F] transition-colors hover:border-[#9E3B2B] hover:text-[#9E3B2B]"
                >
                  <Printer className="h-3.5 w-3.5 shrink-0" />
                  <span>Print Inquiry Summary</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Estimate Bar */}
      <div
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C9963B]/45 bg-[#1C261F]/96 px-4 pt-3 text-[#FAF6EF] shadow-[0_-10px_28px_rgba(28,38,31,0.28)] backdrop-blur-md lg:hidden print:hidden"
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-serif text-base text-[#FAF6EF]">
              {selectedRoom.name}
            </p>
            <p className="text-[11px] text-[#E7C658] tabular-nums">
              ₹{selectedRoom.baseTariff.toLocaleString("en-IN")} / night
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToEstimator}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 bg-[#C9963B] px-4 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1C261F]"
          >
            <span>Request Stay</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}
