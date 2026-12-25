import { FormEvent, useState } from "react";
import { Check, Download, Mail, MessageCircle, Users } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { EVENT_PACKAGES, EVENT_TYPES, VENUE_CAPACITIES } from "../data/events";
import { RESORT, buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";
import { generateEventQuotationPDF } from "../utils/pdfQuote";

export default function WeddingsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("Destination Wedding");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState(200);
  const [roomsNeeded, setRoomsNeeded] = useState(12);
  const [decorPackage, setDecorPackage] = useState("Classic Marigold & Lanterns");
  const [cateringPackage, setCateringPackage] = useState("Signature Veg Feast");
  const [notes, setNotes] = useState("");

  const buildMessage = () =>
    [
      "Hello Shri Krishna Jungle Resort, I'd like to request a wedding / event quotation.",
      name ? `Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      email ? `Email: ${email}` : "",
      `Event Type: ${eventType}`,
      eventDate ? `Preferred Date: ${eventDate}` : "",
      `Estimated Guests: ${guests}`,
      `Rooms Needed: ${roomsNeeded}`,
      `Decoration: ${decorPackage}`,
      `Catering: ${cateringPackage}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleDownloadPDF = (e: FormEvent) => {
    e.preventDefault();
    void submitPublicEnquiry({
      enquiry_type: eventType.toLowerCase().includes("wedding") ? "wedding" : "event",
      name,
      phone,
      email,
      preferred_date: eventDate,
      guest_estimate: guests,
      message: buildMessage(),
    });
    void generateEventQuotationPDF({
      name,
      phone,
      email,
      eventType,
      eventDate,
      guests,
      roomsNeeded,
      decorPackage,
      cateringPackage,
      notes,
    });
  };

  const mailtoHref = `mailto:${RESORT.email}?subject=${encodeURIComponent(
    `Event Quotation Request — ${eventType}`
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <>
      <SEO
        title="Destination Wedding & Event Resort in Khajuraho | Shree Krishna Jungle Resort"
        description="Plan luxury destination weddings, receptions, birthdays, anniversaries, and corporate retreats at Shree Krishna Jungle Resort, Khajuraho. Download a PDF quotation."
        path="/weddings-events"
      />

      <PageHero
        eyebrow="Weddings & Celebrations"
        title="Marry Under the Trees of Khajuraho"
        subtitle="Expansive celebration lawns, red-and-cream heritage balconies, and guestrooms all together — tailored for weddings, receptions, milestones, and retreats."
        image="/media/resort/wedding-arch-bluehour.jpg"
      />

      {/* Event Types */}
      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl mb-12">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
              Every Occasion
            </span>
            <h2 className="mt-3 text-4xl font-light text-ocean">Celebrations We Host</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_TYPES.map((ev) => (
              <div
                key={ev.title}
                className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-6"
              >
                <h3 className="font-serif text-2xl text-ocean">{ev.title}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3E463F]">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lawn & Hall Capacity Cards */}
      <section className="section-spacing bg-[#DDD1BC] text-[#1F2A24] border-y border-[#704E2A]/20 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-amber-gold">
            Venue Capacities
          </span>
          <h2 className="mt-3 text-4xl font-light mb-12">Lawns &amp; Banquet Spaces</h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VENUE_CAPACITIES.map((venue) => (
              <div
                key={venue.name}
                className="rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-7"
              >
                <Users className="h-5 w-5 text-amber-gold" />
                <h3 className="mt-4 font-serif text-2xl text-[#1F2A24]">{venue.name}</h3>
                <p className="mt-2 text-lg font-serif text-amber-gold">{venue.guests}</p>
                <p className="mt-1 text-xs text-[#5C554C]">{venue.seating}</p>
                <p className="mt-4 border-t border-[#1F2A24]/[0.10] pt-3 text-[11px] uppercase tracking-[0.18em] text-[#5C554C]">
                  Ideal for: {venue.idealFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decoration & Catering Packages */}
      <section className="section-spacing bg-[#DDD1BC] border-b border-[#704E2A]/20 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl mb-12">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
              Curated Options
            </span>
            <h2 className="mt-3 text-4xl font-light text-ocean">
              Decoration &amp; Catering Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EVENT_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-xl border border-[#704E2A]/20 bg-sand p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-terracotta">
                      {pkg.type}
                    </span>
                    <span className="font-serif text-xl text-terracotta">{pkg.priceLabel}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl text-ocean">{pkg.name}</h3>
                  <ul className="mt-5 space-y-2 text-xs text-[#3E463F]">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-amber-gold shrink-0" /> {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quotation Request Form + PDF Export */}
      <section className="section-spacing bg-sand px-6 md:px-10" id="quotation">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
              Instant Quotation Summary
            </span>
            <h2 className="mt-3 text-4xl font-light text-ocean">
              Request Your Event Proposal
            </h2>
            <p className="mt-3 text-sm font-light text-[#5C554C]">
              Download a branded PDF summary or share your inquiry directly via WhatsApp or Email.
            </p>
          </div>

          <form
            onSubmit={handleDownloadPDF}
            className="rounded-xl border border-[#704E2A]/25 bg-[#F3ECE0] p-6 md:p-10 shadow-xl shadow-[#1F2A24]/12 space-y-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Event Type</span>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                >
                  <option>Destination Wedding</option>
                  <option>Grand Reception</option>
                  <option>Birthday / Milestone</option>
                  <option>Anniversary / Engagement</option>
                  <option>Corporate Retreat</option>
                </select>
              </label>

              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Event Date</span>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Guests</span>
                <input
                  type="number"
                  min={10}
                  max={600}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value) || 50)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                />
              </label>

              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Rooms Needed</span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  value={roomsNeeded}
                  onChange={(e) => setRoomsNeeded(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Decoration Package</span>
                <select
                  value={decorPackage}
                  onChange={(e) => setDecorPackage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                >
                  <option>Classic Marigold &amp; Lanterns</option>
                  <option>Royal Courtyard Theme</option>
                  <option>Custom Decor (Discuss on call)</option>
                </select>
              </label>

              <label className="block text-xs">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#5C554C]">Catering Package</span>
                <select
                  value={cateringPackage}
                  onChange={(e) => setCateringPackage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#704E2A]/28 bg-sand px-3 py-2.5 text-sm"
                >
                  <option>Signature Veg Feast</option>
                  <option>Royal Pure-Veg Banquet</option>
                  <option>Custom Menu (Discuss on call)</option>
                </select>
              </label>
            </div>

            <textarea
              rows={3}
              placeholder="Tell us about your ceremony schedule, music preferences, or special requests..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
            />

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-bluehour hover:bg-amber-hover transition-colors"
              >
                <Download className="h-4 w-4" />
                Download PDF Quotation
              </button>

              <a
                href={buildWhatsAppUrl(buildMessage())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  void submitPublicEnquiry({
                    enquiry_type: eventType.toLowerCase().includes("wedding") ? "wedding" : "event",
                    name,
                    phone,
                    email,
                    preferred_date: eventDate,
                    guest_estimate: guests,
                    message: buildMessage(),
                  });
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ocean px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF6EF] hover:bg-[#C45B3E] hover:text-[#FAF6EF] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#704E2A]/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ocean hover:border-amber-gold transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
