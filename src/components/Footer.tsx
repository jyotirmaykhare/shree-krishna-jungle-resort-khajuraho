import { MapPin, MessageCircle, Phone, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { RESORT } from "../data/resort";

interface FooterProps {
  onOpenPolicy: () => void;
}

export default function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer
      style={{ paddingBottom: "max(6.25rem, calc(env(safe-area-inset-bottom) + 5.5rem))" }}
      className="bg-[#1F2A24] text-[#F7F3EC]/80 pt-14 px-6 md:px-10 border-t border-[#F7F3EC]/10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
        <div>
          <h4 className="font-serif text-2xl text-sand">{RESORT.name}</h4>
          <p className="mt-1.5 text-[10px] uppercase tracking-[0.3em] text-amber-gold">
            {RESORT.tagline}
          </p>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-sand/55">
            Intimate heritage resort for luxury stays, destination weddings,
            receptions, and private celebrations near the temples of Khajuraho.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={RESORT.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-sand/20 p-2 text-sand/75 hover:border-amber-gold hover:text-amber-gold transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={RESORT.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-sand/20 p-2 text-sand/75 hover:border-amber-gold hover:text-amber-gold transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={RESORT.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-full border border-sand/20 p-2 text-sand/75 hover:border-amber-gold hover:text-amber-gold transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="space-y-2.5">
          <h5 className="text-[10px] font-medium uppercase tracking-[0.26em] text-amber-gold">
            Explore
          </h5>
          <ul className="space-y-2 text-xs">
            <li><Link to="/rooms" className="hover:text-amber-gold transition-colors">Rooms &amp; Accommodation</Link></li>
            <li><Link to="/dining" className="hover:text-amber-gold transition-colors">Restaurant &amp; Menu</Link></li>
            <li><Link to="/weddings-events" className="hover:text-amber-gold transition-colors">Weddings &amp; Events</Link></li>
            <li><Link to="/festivals" className="hover:text-amber-gold transition-colors">Festivals &amp; Dinners</Link></li>
            <li><Link to="/gallery" className="hover:text-amber-gold transition-colors">Gallery</Link></li>
            <li><Link to="/explore" className="hover:text-amber-gold transition-colors">Khajuraho Tourism</Link></li>
            <li><Link to="/blog" className="hover:text-amber-gold transition-colors">Travel &amp; Wedding Blog</Link></li>
            <li><Link to="/about" className="hover:text-amber-gold transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="text-[10px] font-medium uppercase tracking-[0.26em] text-amber-gold">
            Location
          </h5>
          <a
            href={RESORT.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2.5 text-sm leading-relaxed text-sand/80 hover:text-amber-gold transition-colors"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-gold" />
            <span>{RESORT.address}</span>
          </a>
          <button
            type="button"
            onClick={onOpenPolicy}
            className="mt-2 inline-block text-xs underline underline-offset-4 text-sand/65 hover:text-amber-gold transition-colors"
          >
            Cancellation Policy
          </button>
        </div>

        <div className="space-y-3">
          <h5 className="text-[10px] font-medium uppercase tracking-[0.26em] text-amber-gold">
            Reservations
          </h5>
          <div className="flex flex-col space-y-2.5 text-sm">
            <a
              href={RESORT.phoneHref}
              className="inline-flex items-center gap-2.5 text-sand/80 hover:text-amber-gold transition-colors"
            >
              <Phone className="h-4 w-4 text-amber-gold" />
              {RESORT.phoneDisplay}
            </a>
            <a
              href={RESORT.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sand/80 hover:text-amber-gold transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-amber-gold" />
              WhatsApp Concierge
            </a>
            <Link
              to="/contact"
              className="mt-1 inline-block text-xs uppercase tracking-[0.2em] text-amber-gold hover:underline"
            >
              Contact Page →
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-sand/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sand/45">
        <span>
          © {new Date().getFullYear()} {RESORT.name}, {RESORT.city}. All rights reserved.
        </span>
        <div className="flex items-center gap-4">
          <span>Direct inquiry only · No online payment gateway</span>
          <Link
            to="/admin/login"
            className="whitespace-nowrap text-[11px] text-sand/35 hover:text-amber-gold transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
