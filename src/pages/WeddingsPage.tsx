import { FormEvent, useState } from "react";
import { Check, Download, Mail, MessageCircle, Users } from "lucide-react";
import SEO from "../components/SEO";
import { JsonLd, buildEventVenueSchema } from "../components/StructuredData";
import PageHero from "../components/PageHero";
import { EVENT_PACKAGES, EVENT_TYPES, VENUE_CAPACITIES } from "../data/events";
import { RESORT, buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";
import { generateEventQuotationPDF } from "../utils/pdfQuote";

const VENUE_IMAGES: Record<string, string> = {
  "Grand Celebration Lawn": "/media/resort/lawn-garden-sunny.webp",
  "Heritage Courtyard": "/media/resort/courtyard-facade.webp",
  "Indoor Banquet Hall": "/media/resort/dining-hall-wide.jpg",
};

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

  const handleSelectPackage = (pkgType: string, pkgName: string) => {
    if (pkgType === "Decoration") {
      setDecorPackage(pkgName);
    } else if (pkgType === "Catering") {
      setCateringPackage(pkgName);
    }
    document.getElementById("quotation")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buildMessage = () =>
    [
      "Hello Shree Krishna Jungle Resort, I'd like to request a wedding / event quotation.",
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
      <SEO path="/weddings-events" />
      <JsonLd id="skjr-eventvenue-jsonld" schema={buildEventVenueSchema()} />

      <PageHero
        eyebrow="Weddings & Celebrations"
        title="Marry Under the Trees of Khajuraho"
        subtitle="Expansive celebration lawns, red-and-cream heritage balconies, and guestrooms all together — tailored for weddings, receptions, milestones, and retreats."
        image="/media/resort/wedding-arch-bluehour.webp"
      />

      {/* Event Types — Parchment */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
              Every Occasion
            </span>
            <h2 className="mt-3 text-4xl font-light text-[#1C261F]">Celebrations We Host</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_TYPES.map((ev) => (
              <div
                key={ev.title}
                className="border border-[#704E2A]/22 bg-[#F3ECE0] p-6"
              >
                <h3 className="font-serif text-2xl text-[#1C261F]">{ev.title}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#53493E]">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lawn & Hall Capacity Cards with Real Photos — Linen */}
      <section className="section-spacing border-y border-[#704E2A]/20 bg-[#DDD1BC] px-6 text-[#1C261F] md:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9C6B21]">
            Venue Capacities
          </span>
          <h2 className="mb-12 mt-3 text-4xl font-light">Lawns &amp; Banquet Spaces</h2>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {VENUE_CAPACITIES.map((venue) => (
              <article
                key={venue.name}
                className="group overflow-hidden border border-[#704E2A]/22 bg-[#F3ECE0]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1C261F]">
                  <img
                    src={VENUE_IMAGES[venue.name] || "/media/resort/lawn-garden-sunny.webp"}
                    alt={venue.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[#9C6B21]">
                    <Users className="h-4 w-4" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em]">
                      {venue.guests}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl text-[#1C261F]">{venue.name}</h3>
                  <p className="mt-1 text-xs text-[#53493E]">{venue.seating}</p>
                  <p className="mt-4 border-t border-[#704E2A]/18 pt-3 text-[11px] uppercase tracking-[0.16em] text-[#53493E]">
                    Ideal for: {venue.idealFor}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Decoration & Catering Packages (Interactive Pre-Select) — Warm Card */}
      <section className="section-spacing border-b border-[#704E2A]/20 bg-[#F3ECE0] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
              Curated Options
            </span>
            <h2 className="mt-3 text-4xl font-light text-[#1C261F]">
              Decoration &amp; Catering Packages
            </h2>
            <p className="mt-2 text-xs text-[#53493E]">
              Tap any package below to pre-select it in your proposal request form.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EVENT_PACKAGES.map((pkg) => {
              const isSelected =
                (pkg.type === "Decoration" && decorPackage === pkg.name) ||
                (pkg.type === "Catering" && cateringPackage === pkg.name);
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => handleSelectPackage(pkg.type, pkg.name)}
                  className={`flex flex-col justify-between border p-7 text-left transition-colors ${
                    isSelected
                      ? "border-[#9C6B21] bg-[#E8DFD0] shadow-[0_14px_34px_-18px_rgba(28,38,31,0.22)]"
                      : "border-[#704E2A]/22 bg-[#E8DFD0]/55 hover:border-[#9E3B2B]"
                  }`}
                >
                  <div className="w-full">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
                        {pkg.type}
                      </span>
                      <span className="font-serif text-xl text-[#9E3B2B] tabular-nums">
                        {pkg.priceLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-3xl text-[#1C261F]">{pkg.name}</h3>
                    <ul className="mt-5 space-y-2 text-xs text-[#53493E]">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#9C6B21]" /> {inc}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-[#704E2A]/18 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#1C261F]">
                      {isSelected ? "Selected for Proposal ✓" : "Select This Package →"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quotation Request Form + PDF Export — Parchment */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10 scroll-mt-20" id="quotation">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
              Instant Quotation Summary
            </span>
            <h2 className="mt-3 text-4xl font-light text-[#1C261F]">
              Request Your Event Proposal
            </h2>
            <p className="mt-3 text-sm font-light text-[#53493E]">
              Download a branded PDF summary or share your inquiry directly via WhatsApp or Email.
            </p>
          </div>

          <form
            onSubmit={handleDownloadPDF}
            className="space-y-5 border border-[#704E2A]/25 bg-[#F3ECE0] p-6 shadow-[0_24px_55px_-28px_rgba(28,38,31,0.28)] md:p-10"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Your Full Name *
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3.5 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Phone / WhatsApp *
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  required
                  placeholder="+91"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3.5 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
                />
              </label>
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Email Address
                </span>
                <input
                  type="email"
                  placeholder="Optional"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3.5 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Event Type
                </span>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                >
                  <option>Destination Wedding</option>
                  <option>Grand Reception</option>
                  <option>Birthday / Milestone</option>
                  <option>Anniversary / Engagement</option>
                  <option>Corporate Retreat</option>
                </select>
              </label>

              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Event Date
                </span>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Guests
                </span>
                <input
                  type="number"
                  min={10}
                  max={600}
                  inputMode="numeric"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value) || 50)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
                />
              </label>

              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Rooms Needed
                </span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  inputMode="numeric"
                  value={roomsNeeded}
                  onChange={(e) => setRoomsNeeded(Number(e.target.value) || 0)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Decoration Package
                </span>
                <select
                  value={decorPackage}
                  onChange={(e) => setDecorPackage(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                >
                  <option>Classic Marigold &amp; Lanterns</option>
                  <option>Royal Courtyard Theme</option>
                  <option>Custom Decor (Discuss on call)</option>
                </select>
              </label>

              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                  Catering Package
                </span>
                <select
                  value={cateringPackage}
                  onChange={(e) => setCateringPackage(e.target.value)}
                  className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-3 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
                >
                  <option>Signature Veg Feast</option>
                  <option>Royal Pure-Veg Banquet</option>
                  <option>Custom Menu (Discuss on call)</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                Ceremony Notes &amp; Requests
              </span>
              <textarea
                rows={3}
                placeholder="Tell us about your ceremony schedule or special requests..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-3 text-sm outline-none focus:border-[#9E3B2B]"
              />
            </label>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#9C6B21] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] transition-colors hover:bg-[#7E5518]"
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
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#1C261F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>

              <a
                href={mailtoHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#704E2A]/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#1C261F] transition-colors hover:border-[#9E3B2B] hover:text-[#9E3B2B]"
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
