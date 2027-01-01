import { FormEvent, useState } from "react";
import { Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import LocationAttractions from "../components/LocationAttractions";
import { RESORT, buildWhatsAppUrl } from "../data/resort";
import { submitPublicEnquiry } from "../lib/submitEnquiry";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Room Inquiry");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Hello Shri Krishna Jungle Resort,",
      `Subject: ${subject}`,
      name ? `Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const enquiryType = subject.toLowerCase().includes("wedding")
      ? "wedding"
      : subject.toLowerCase().includes("festival")
        ? "festival"
        : subject.toLowerCase().includes("event") || subject.toLowerCase().includes("party")
          ? "event"
          : subject.toLowerCase().includes("room")
            ? "room"
            : "general";

    void submitPublicEnquiry({
      enquiry_type: enquiryType,
      name,
      phone,
      message: text,
    });
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Shri Krishna Jungle Resort, Khajuraho directly via phone or WhatsApp (+91 62327 81184) for room stays, dining, weddings, and events."
        path="/contact"
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact & Reservations"
        subtitle="Speak directly with our front desk team in Khajuraho for rooms, weddings, dining, and group inquiries."
        image="/media/resort/reception-night-glow.jpg"
      />

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr]">
          {/* Contact Info & Actions */}
          <div className="space-y-8">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
                Direct Desk
              </span>
              <h2 className="mt-3 text-4xl font-light text-ocean">We&apos;re Happy to Help</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#3E463F]">
                Reach us anytime for availability, custom wedding packages, or directions from
                Khajuraho Airport and Railway Station.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={RESORT.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 hover:border-amber-gold transition-colors"
              >
                <div className="rounded-full bg-amber-gold/15 p-3 text-terracotta">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#5C554C]/80">
                    Phone
                  </span>
                  <span className="font-serif text-2xl text-ocean">{RESORT.phoneDisplay}</span>
                </div>
              </a>

              <a
                href={RESORT.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 hover:border-amber-gold transition-colors"
              >
                <div className="rounded-full bg-amber-gold/15 p-3 text-terracotta">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#5C554C]/80">
                    WhatsApp Concierge
                  </span>
                  <span className="font-serif text-2xl text-ocean">Chat on WhatsApp</span>
                </div>
              </a>

              <a
                href={RESORT.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-[#704E2A]/20 bg-[#F3ECE0] p-5 hover:border-amber-gold transition-colors"
              >
                <div className="rounded-full bg-amber-gold/15 p-3 text-terracotta">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#5C554C]/80">
                    Address
                  </span>
                  <span className="text-sm text-ocean">{RESORT.address}</span>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={RESORT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#704E2A]/28 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-ocean hover:border-amber-gold transition-colors"
              >
                <Instagram className="h-4 w-4 text-terracotta" /> Instagram
              </a>
              <a
                href={RESORT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#704E2A]/28 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-ocean hover:border-amber-gold transition-colors"
              >
                <Facebook className="h-4 w-4 text-terracotta" /> Facebook
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#704E2A]/25 bg-[#F3ECE0] p-7 md:p-9 shadow-xl shadow-[#1F2A24]/12 space-y-4"
          >
            <h3 className="font-serif text-3xl text-ocean">Send an Inquiry</h3>
            <p className="text-xs text-[#5C554C]">
              Submitting opens a pre-filled WhatsApp message to our front desk.
            </p>

            <input
              type="text"
              required
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
            />
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
            />
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
            >
              <option>Room Inquiry</option>
              <option>Wedding / Reception</option>
              <option>Restaurant / Private Dinner</option>
              <option>Festival Event</option>
              <option>General Question</option>
            </select>
            <textarea
              rows={4}
              placeholder="Dates, guest count, or questions..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-[#704E2A]/28 bg-sand px-4 py-3 text-sm outline-none focus:border-amber-gold"
            />
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ocean px-8 text-xs font-medium uppercase tracking-[0.2em] text-sand hover:bg-[#C45B3E] hover:text-[#FAF6EF] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Send Inquiry on WhatsApp
            </button>
          </form>
        </div>

        {/* Google Map Embed */}
        <div className="mx-auto mt-16 max-w-7xl overflow-hidden rounded-xl border border-[#704E2A]/25 shadow-lg aspect-[16/9] max-h-[440px] w-full bg-cream">
          <iframe
            title="Shri Krishna Jungle Resort Khajuraho Map"
            src={RESORT.mapsEmbedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <LocationAttractions />
    </>
  );
}
