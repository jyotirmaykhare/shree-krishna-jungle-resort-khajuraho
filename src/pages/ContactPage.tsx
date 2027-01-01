import { FormEvent, useState } from "react";
import { CheckCircle2, Clock, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = [
      "Hello Shree Krishna Jungle Resort,",
      `Subject: ${subject}`,
      name.trim() ? `Name: ${name.trim()}` : "",
      phone.trim() ? `Phone: ${phone.trim()}` : "",
      message.trim() ? `Message: ${message.trim()}` : "",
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
      name: name.trim(),
      phone: phone.trim(),
      message: text,
    });
    const waUrl = buildWhatsAppUrl(text);
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Shree Krishna Jungle Resort, Khajuraho directly via phone or WhatsApp (+91 62327 81184) for room stays, dining, weddings, and events."
        path="/contact"
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Contact & Reservations"
        subtitle="Speak directly with our front desk team in Khajuraho for rooms, weddings, dining, and group inquiries."
        image="/media/resort/reception-night-glow.webp"
      />

      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.15fr]">
          {/* Contact Info & Actions */}
          <div className="space-y-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
                Direct Desk
              </span>
              <h2 className="mt-3 text-4xl font-light text-[#1C261F]">We&apos;re Happy to Help</h2>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#53493E]">
                Reach us anytime for availability, custom wedding packages, or directions from
                Khajuraho Airport and Railway Station.
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href={RESORT.phoneHref}
                className="flex items-center gap-4 border border-[#704E2A]/22 bg-[#F3ECE0] p-5 transition-colors hover:border-[#9C6B21]"
              >
                <div className="bg-[#9C6B21]/14 p-3 text-[#9E3B2B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53493E]">
                    Phone
                  </span>
                  <span className="font-serif text-2xl text-[#1C261F] tabular-nums">
                    {RESORT.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={RESORT.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-[#704E2A]/22 bg-[#F3ECE0] p-5 transition-colors hover:border-[#9C6B21]"
              >
                <div className="bg-[#9C6B21]/14 p-3 text-[#9E3B2B]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53493E]">
                    WhatsApp Concierge
                  </span>
                  <span className="font-serif text-2xl text-[#1C261F]">Chat on WhatsApp</span>
                </div>
              </a>

              <a
                href={`mailto:${RESORT.email}`}
                className="flex items-center gap-4 border border-[#704E2A]/22 bg-[#F3ECE0] p-5 transition-colors hover:border-[#9C6B21]"
              >
                <div className="bg-[#9C6B21]/14 p-3 text-[#9E3B2B]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53493E]">
                    Email
                  </span>
                  <span className="block truncate text-sm text-[#1C261F]">{RESORT.email}</span>
                </div>
              </a>

              <a
                href={RESORT.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-[#704E2A]/22 bg-[#F3ECE0] p-5 transition-colors hover:border-[#9C6B21]"
              >
                <div className="bg-[#9C6B21]/14 p-3 text-[#9E3B2B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53493E]">
                    Address
                  </span>
                  <span className="text-sm text-[#1C261F]">{RESORT.address}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 border border-[#704E2A]/22 bg-[#F3ECE0] p-5">
                <div className="bg-[#9C6B21]/14 p-3 text-[#9E3B2B]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#53493E]">
                    Front Desk &amp; Check-in Hours
                  </span>
                  <span className="text-sm text-[#1C261F]">
                    Check-in 12:00 PM · Check-out 11:00 AM · Reception Open Daily
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {/* TODO: Re-enable Instagram link once official @shreekrishnajungleresort URL is provided */}
              <a
                href={RESORT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#704E2A]/28 bg-[#F3ECE0] px-5 text-xs uppercase tracking-[0.18em] text-[#1C261F] transition-colors hover:border-[#9C6B21]"
              >
                <Facebook className="h-4 w-4 text-[#9E3B2B]" /> Facebook
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 border border-[#704E2A]/25 bg-[#F3ECE0] p-7 shadow-[0_24px_55px_-28px_rgba(28,38,31,0.28)] md:p-9"
          >
            <h3 className="font-serif text-3xl text-[#1C261F]">Send an Inquiry</h3>
            <p className="text-xs text-[#53493E]">
              Submitting saves your request with our Front Desk and opens a pre-filled WhatsApp message.
            </p>

            {submittedUrl && (
              <div
                role="status"
                className="flex flex-col gap-2 border border-[#1B4332]/30 bg-[#ECF5F0] p-4 text-xs text-[#1B4332]"
              >
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thank you — your inquiry has been logged with our Front Desk.</span>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1.5 font-semibold underline underline-offset-4 hover:text-[#9E3B2B]"
                >
                  Open WhatsApp if it didn&apos;t launch automatically →
                </a>
              </div>
            )}

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                Your Name *
              </span>
              <input
                type="text"
                required
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
              />
            </label>

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                Phone / WhatsApp Number *
              </span>
              <input
                type="tel"
                inputMode="tel"
                required
                placeholder="+91"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm tabular-nums outline-none focus:border-[#9E3B2B]"
              />
            </label>

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                Inquiry Type
              </span>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 min-h-[44px] w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-2.5 text-sm outline-none focus:border-[#9E3B2B]"
              >
                <option>Room Inquiry</option>
                <option>Wedding / Reception</option>
                <option>Restaurant / Private Dinner</option>
                <option>Festival Event</option>
                <option>General Question</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#53493E]">
                Dates, Guests or Message
              </span>
              <textarea
                rows={4}
                placeholder="Share your preferred dates, guest count, or questions..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full border border-[#704E2A]/28 bg-[#FAF6EF] px-4 py-3 text-sm outline-none focus:border-[#9E3B2B]"
              />
            </label>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#1C261F] px-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:bg-[#9E3B2B]"
            >
              <MessageCircle className="h-4 w-4" />
              Send Inquiry on WhatsApp
            </button>
          </form>
        </div>

        {/* Google Map Embed */}
        <div className="mx-auto mt-16 aspect-[16/9] max-h-[440px] w-full max-w-7xl overflow-hidden border border-[#704E2A]/25 bg-[#DDD1BC] shadow-lg">
          <iframe
            title="Shree Krishna Jungle Resort Khajuraho Map"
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
