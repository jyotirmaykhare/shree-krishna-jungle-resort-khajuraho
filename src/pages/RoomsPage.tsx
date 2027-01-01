import { useMemo, useState } from "react";
import { BedDouble, Check, MessageCircle, Printer, Users } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { MEAL_PLANS, MealPlanCode, ROOMS } from "../data/rooms";
import { buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";

const FILTER_TABS = ["All", "Duplex", "Suite"] as const;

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
    `Hello Shree Krishna Jungle Resort, I'd like to request a reservation inquiry (no online payment).`,
    guestName ? `Name: ${guestName}` : "",
    guestPhone ? `Phone: ${guestPhone}` : "",
    `Room: ${selectedRoom.name} (${roomsCount} room${roomsCount > 1 ? "s" : ""})`,
    `Meal Plan: ${activeMeal.label}`,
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

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-12 print:hidden">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-full px-6 py-2.5 text-xs uppercase tracking-[0.2em] transition-all ${
                  filter === tab
                    ? "bg-[#B47B2B] text-[#FAF6EF] font-semibold hover:bg-[#C45B3E]"
                    : "border border-[#704E2A]/28 text-[#3E463F] hover:border-amber-gold hover:text-terracotta"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.55fr_1fr] items-start">
            {/* Room Cards */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-1">
              {filteredRooms.map((room) => {
                const isSelected = room.id === selectedRoomId;
                return (
                  <article
                    key={room.id}
                    className={`overflow-hidden rounded-xl border bg-[#DDD1BC] transition-all ${
                      isSelected
                        ? "border-amber-gold shadow-xl shadow-[#1F2A24]/12"
                        : "border-[#704E2A]/20 hover:border-[#1F2A24]/[0.26]"
                    } grid grid-cols-1 md:grid-cols-[1fr_1.2fr]`}
                  >
                    <div className="aspect-[4/3] md:aspect-auto overflow-hidden bg-[#1F2A24]">
                      <img
                        src={room.image}
                        alt={room.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                          <div className="min-w-0">
                            <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta">
                              {room.category}
                            </span>
                            <h2 className="mt-1 font-serif text-2xl sm:text-3xl leading-tight text-ocean">{room.name}</h2>
                          </div>
                          <div className="sm:text-right shrink-0">
                            <span className="font-serif text-2xl text-terracotta tabular-nums">
                              ₹{room.baseTariff.toLocaleString("en-IN")}
                            </span>
                            <span className="inline sm:block ml-1.5 sm:ml-0 text-[10px] uppercase tracking-[0.16em] text-[#5C554C]/80">
                              / night base
                            </span>
                          </div>
                        </div>

                        <p className="mt-3 text-sm font-light leading-relaxed text-[#3E463F]">
                          {room.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#5C554C]">
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="h-3.5 w-3.5 text-amber-gold" /> Up to {room.maxGuests} guests
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <BedDouble className="h-3.5 w-3.5 text-amber-gold" /> {room.bedType} · {room.size}
                          </span>
                        </div>

                        <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-[#3E463F]">
                          {room.amenities.map((a) => (
                            <li key={a} className="inline-flex items-center gap-1.5">
                              <Check className="h-3 w-3 text-amber-gold shrink-0" /> {a}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[#704E2A]/20 print:hidden">
                        <span className="text-[11px] text-[#5C554C]/80">
                          Extra bed: ₹{room.extraBedTariff}/night
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          className={`rounded-full px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                            isSelected
                              ? "bg-amber-gold text-bluehour"
                              : "bg-[#B47B2B] text-[#FAF6EF] font-semibold hover:bg-[#C45B3E] hover:bg-[#1F2A24]"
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
            <aside className="rounded-xl border border-[#704E2A]/25 bg-[#F3ECE0] p-6 md:p-7 shadow-xl shadow-[#1F2A24]/12 lg:sticky lg:top-24">
              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-terracotta">
                Estimated Stay Summary
              </p>
              <h3 className="mt-1 font-serif text-3xl text-ocean">
                {selectedRoom.name}
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Check-in</span>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Check-out</span>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || undefined}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Guests</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      inputMode="numeric"
                      value={guests}
                      onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Rooms</span>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      inputMode="numeric"
                      value={roomsCount}
                      onChange={(e) => setRoomsCount(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1 min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                    />
                  </label>
                </div>

                {/* Meal Plan Selector */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Meal Plan</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {MEAL_PLANS.map((plan) => (
                      <button
                        key={plan.code}
                        type="button"
                        onClick={() => setMealPlan(plan.code)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          mealPlan === plan.code
                            ? "border-amber-gold bg-amber-gold/15 text-ocean font-medium"
                            : "border-[#704E2A]/25 bg-sand text-[#5C554C] hover:border-ocean/35"
                        }`}
                      >
                        <span className="block font-semibold">{plan.code}</span>
                        <span className="text-[10px] opacity-75">
                          +₹{plan.supplementPerGuestPerNight}/guest
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#5C554C]">{activeMeal.description}</p>
                </div>

                {/* Extra Bed Toggle */}
                <label className="flex items-center justify-between rounded-lg border border-[#704E2A]/25 bg-sand px-3.5 py-2.5 cursor-pointer">
                  <span className="text-xs text-ocean">
                    Add Extra Bed (+₹{selectedRoom.extraBedTariff}/room/night)
                  </span>
                  <input
                    type="checkbox"
                    checked={extraBed}
                    onChange={(e) => setExtraBed(e.target.checked)}
                    className="h-4 w-4 accent-[#8C3B2B]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 print:hidden">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                  />
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="Phone Number"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2 text-base sm:text-xs"
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 space-y-2 border-t border-[#704E2A]/25 pt-4 text-xs text-[#3E463F]">
                <div className="flex justify-between">
                  <span>Room ({roomsCount} × {nights} night{nights > 1 ? "s" : ""})</span>
                  <span>₹{roomSubtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Meal Plan ({activeMeal.code} × {guests} guest{guests > 1 ? "s" : ""})</span>
                  <span>₹{mealSubtotal.toLocaleString("en-IN")}</span>
                </div>
                {extraBed && (
                  <div className="flex justify-between">
                    <span>Extra Bed</span>
                    <span>₹{extraBedSubtotal.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#704E2A]/25 pt-3 text-base font-medium text-ocean">
                  <span>Indicative Total</span>
                  <span className="font-serif text-2xl text-terracotta">
                    ₹{estimatedTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="text-[10px] text-[#5C554C]/80">
                  No online payment is charged. Final taxes &amp; availability are confirmed directly via WhatsApp or phone.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 print:hidden">
                <button
                  type="button"
                  onClick={handleRequestReservation}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ocean px-5 py-3 text-center text-[11px] font-medium uppercase leading-snug tracking-[0.16em] text-sand hover:bg-[#C45B3E] hover:text-[#FAF6EF] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Request via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#704E2A]/35 px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-ocean hover:border-amber-gold transition-colors"
                >
                  <Printer className="h-3.5 w-3.5 shrink-0" />
                  <span>Print Inquiry Summary</span>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
