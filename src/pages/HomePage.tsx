import { ArrowRight, ExternalLink, MapPin, MessageCircle, Star } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import InquiryBar from "../components/InquiryBar";
import Experience from "../components/Experience";
import Sanctuary from "../components/Sanctuary";
import Amenities from "../components/Amenities";
import HomeFAQ from "../components/HomeFAQ";
import CTA from "../components/CTA";
import { RESORT } from "../data/resort";
import { DINING_INFO, MENU_ITEMS } from "../data/dining";
import { FESTIVALS } from "../data/festivals";
import { DESTINATIONS } from "../data/explore";
import { GALLERY_ITEMS } from "../data/gallery";
import { NEARBY_LANDMARKS } from "../config/seoConfig";
import { DEMO_ROOMS } from "../lib/demoData";

// Single source of truth computed from room inventory (6 + 10 + 4 + 4 = 24 units)
// TODO: Confirm final room count (24 vs 26) with resort owner
const TOTAL_ROOM_UNITS = DEMO_ROOMS.reduce((sum, r) => sum + r.total_units, 0);

const RESORT_STATS = [
  { value: String(TOTAL_ROOM_UNITS), label: "Rooms & Cottages", sub: "Cottage Duplex Rooms & Suites" },
  { value: "450", label: "Wedding Lawn Capacity", sub: "Open-air under the trees" },
  { value: "2.5 km", label: "To UNESCO Temples", sub: "8 minutes from Western Group" },
  // TODO: Replace with verified Google Business Profile rating & review count
  { value: "4.6", label: "Guest Rating / 5", sub: "Families & wedding hosts" },
];

export default function HomePage() {
  const signatureDishes = MENU_ITEMS.filter((item) => item.signature).slice(0, 5);
  const featuredFestivals = FESTIVALS.slice(0, 3);
  const nearbySpots = DESTINATIONS.slice(0, 4);
  const [heroPhoto, ...mosaicPhotos] = GALLERY_ITEMS.slice(0, 5);

  return (
    <>
      <SEO
        title="Shree Krishna Jungle Resort | Best Jungle Resort Near Khajuraho"
        description="Stay at Shree Krishna Jungle Resort, Khajuraho — serene cottage duplex rooms, pure-veg dining, and weddings 2.5 km from temples & near Panna National Park."
        path="/"
      />

      <Hero />

      {/* Highlighted Royal Forest Statement & Inquiry Ledger (Zero Hero Overlap) */}
      <section className="relative z-20 border-y border-[#C9963B]/45 bg-[#1C261F] px-6 py-16 md:px-10 md:py-24 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(201,150,59,0.16), transparent 68%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(158,59,43,0.14), transparent 65%)",
          }}
        />
        {/* Subtle inset brass architectural frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 md:inset-5 border border-[#E7C658]/15"
        />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="ornament-rule text-[10.5px] font-medium uppercase tracking-[0.36em] text-[#E7C658]">
            <span>Khajuraho · Madhya Pradesh</span>
          </p>

          <h1
            className="mt-6 font-serif text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl md:text-[4.25rem]"
            style={{ color: "#FAF6EF" }}
          >
            Where Luxury Weddings{" "}
            <span className="italic font-normal" style={{ color: "#E7C658" }}>
              Unfold Under the Stars
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-[1.8] text-[#E8DFD0]/88 sm:text-base font-light">
            Destination weddings, royal receptions, and private celebrations
            amid lantern-lit gardens and heritage courtyards at Shree Krishna
            Jungle Resort.
          </p>

          <div className="mt-9 mb-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/916232781184?text=Hello%20Shree%20Krishna%20Jungle%20Resort%2C%20I%27d%20like%20to%20inquire%20about%20a%20wedding%2C%20reception%2C%20or%20private%20event.%0AOccasion%3A%20%0ADates%3A%20%0AGuest%20Count%3A%20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C9963B] px-9 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] transition-colors duration-200 hover:bg-[#E7C658]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Plan Your Celebration
            </a>

            <a
              href="#sanctuary"
              className="group inline-flex items-center justify-center gap-2.5 border border-[#FAF6EF]/45 px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF6EF] transition-colors duration-200 hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              Explore Rooms
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="relative z-10">
          <InquiryBar />
        </div>
      </section>

      {/* Open Architectural Stats Ledger (No Boxed Card Spam) */}
      <section className="border-b border-[#704E2A]/20 bg-[#E8DFD0] px-6 py-12 md:px-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#704E2A]/18 md:grid-cols-4 md:divide-y-0 md:divide-x">
          {RESORT_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="px-4 py-6 text-center md:py-2"
            >
              <p className="font-serif text-4xl md:text-5xl font-light text-[#9E3B2B] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#1C261F]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs font-light text-[#53493E]">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Experience />

      <Sanctuary />

      {/* Printed-Menu Editorial Dining Spread */}
      <section className="section-spacing bg-[#DDD1BC] border-b border-[#704E2A]/20 px-6 md:px-10 overflow-hidden">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Photograph */}
          <div className="lg:col-span-7 relative">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#1C261F] shadow-[0_30px_60px_-28px_rgba(45,32,18,0.45)]">
              <img
                src="/media/resort/dining-hall-warm.jpg"
                alt="The Courtyard Kitchen dining hall at Shree Krishna Jungle Resort"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#704E2A]/20 pt-4 sm:grid-cols-4">
              {DINING_INFO.timings.map((t) => (
                <div key={t.service}>
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B]">
                    {t.service}
                  </p>
                  <p className="mt-0.5 text-xs text-[#53493E] tabular-nums">{t.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tactile Printed Linen Menu Card */}
          <div className="lg:col-span-5 lg:-ml-16 relative z-10">
            <div className="border border-[#704E2A]/30 bg-[#F5EFE4] p-8 md:p-10 shadow-[0_28px_60px_-28px_rgba(45,32,18,0.38)]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
                From the Kitchen
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl font-light text-[#1C261F]">
                {DINING_INFO.name}
              </h2>
              <p className="mt-2 text-xs italic font-serif text-base text-[#53493E]">
                {DINING_INFO.subtitle}
              </p>

              <div className="my-6 h-px bg-[#704E2A]/20" />

              <ul className="space-y-4">
                {signatureDishes.map((dish) => (
                  <li key={dish.id}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-xl text-[#1C261F] shrink-0">
                        {dish.name}
                      </span>
                      <span className="flex-1 border-b border-dotted border-[#704E2A]/35 mb-1" />
                      <span className="font-serif text-lg text-[#9E3B2B] tabular-nums shrink-0">
                        ₹{dish.price}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-light text-[#53493E]">
                      {dish.description}
                    </p>
                  </li>
                ))}
              </ul>

              <Link
                to="/dining"
                className="group mt-8 inline-flex items-center gap-2.5 border-b border-[#9E3B2B] pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B] hover:border-[#1C261F] hover:text-[#1C261F] transition-colors"
              >
                Explore Complete Menu
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Amenities />

      {/* Horizontal Editorial Calendar Ledger — Festivals & Evenings */}
      <section className="section-spacing bg-[#F3ECE0] border-y border-[#704E2A]/18 px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#704E2A]/20 pb-7">
            <div>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
                Seasonal Calendar
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
                Seasonal <span className="italic text-[#9E3B2B]">Stays &amp; Dinners</span>
              </h2>
            </div>
            <Link
              to="/festivals"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] hover:text-[#9E3B2B] transition-colors"
            >
              All Celebrations
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="divide-y divide-[#704E2A]/18">
            {featuredFestivals.map((fest) => (
              <article
                key={fest.id}
                className="group grid grid-cols-1 gap-6 py-8 md:grid-cols-[190px_1fr_auto] md:items-center"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#1C261F]">
                  <img
                    src={fest.image}
                    alt={fest.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="md:px-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B21]">
                    {fest.season}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-light text-[#1C261F] group-hover:text-[#9E3B2B] transition-colors">
                    {fest.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-[#53493E]">
                    {fest.description}
                  </p>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 md:text-right shrink-0">
                  <span className="font-serif text-xl text-[#9E3B2B] tabular-nums">
                    {fest.priceLabel}
                  </span>
                  <Link
                    to="/festivals"
                    className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] border-b border-[#1C261F]/40 pb-0.5 hover:border-[#9E3B2B] hover:text-[#9E3B2B] transition-colors"
                  >
                    Reserve →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric Photographer's Mosaic — Courtyard Gallery */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
                Photo Journal
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
                Life Around the Courtyard
              </h2>
            </div>
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B] hover:text-[#1C261F] transition-colors"
            >
              Open Full Gallery
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Large Anchor Frame */}
            <Link
              to="/gallery"
              className="group relative aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-auto overflow-hidden bg-[#1C261F]"
            >
              <img
                src={heroPhoto.src}
                alt={heroPhoto.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121914]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF6EF]">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#E7C658]">
                  {heroPhoto.category}
                </span>
                <p className="mt-1 font-serif text-2xl md:text-3xl font-light">{heroPhoto.title}</p>
              </div>
            </Link>

            {/* 4 Paired Right Frames */}
            <div className="grid grid-cols-2 gap-4 md:col-span-5">
              {mosaicPhotos.map((photo) => (
                <Link
                  key={photo.id}
                  to="/gallery"
                  className="group relative aspect-[4/3] overflow-hidden bg-[#1C261F]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121914]/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-[#FAF6EF]">
                    <p className="font-serif text-base leading-snug">{photo.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consolidated Travel Index & Connectivity — Explore Khajuraho */}
      <section
        id="location-attractions"
        className="section-spacing bg-[#DDD1BC] border-y border-[#704E2A]/20 px-6 md:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#704E2A]/20 pb-7">
            <div>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
                Location &amp; Connectivity
              </span>
              <h2 className="mt-3 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
                Temples, Canyons &amp; <span className="italic text-[#9E3B2B]">Drive Times</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={RESORT.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4332] border-b border-[#1B4332]/40 pb-0.5 hover:border-[#9E3B2B] hover:text-[#9E3B2B] transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#9E3B2B]" />
                <span>Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <Link
                to="/explore"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C261F] hover:text-[#9E3B2B] transition-colors"
              >
                Travel Guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {nearbySpots.map((spot) => (
              <article key={spot.id} className="group flex flex-col border-b border-[#704E2A]/20 pb-6">
                <div className="aspect-[4/3] overflow-hidden bg-[#1C261F]">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C6B21] tabular-nums">
                  {spot.distance} · {spot.driveTime}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-light text-[#1C261F]">
                  {spot.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#53493E] flex-1">
                  {spot.description}
                </p>
              </article>
            ))}
          </div>

          {/* Quick Transit Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#704E2A]/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {NEARBY_LANDMARKS.map((lm) => (
              <div key={lm.name} className="flex flex-col border border-[#704E2A]/18 bg-[#F3ECE0] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E3B2B] tabular-nums">
                  {lm.distance} · {lm.driveTime}
                </p>
                <p className="mt-1 font-serif text-lg text-[#1C261F]">{lm.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Guestbook Pull-Quotes */}
      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="ornament-rule text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9C6B21]">
              <span>Guestbook</span>
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl text-[#1C261F]">
              Words From <span className="italic text-[#9E3B2B]">Our Guests</span>
            </h2>
            {/* TODO: Replace with verified Google Business Profile rating & review count */}
            <div className="mt-4 inline-flex items-center gap-3 text-xs text-[#53493E]">
              <span className="inline-flex items-center gap-0.5 text-[#9C6B21]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#9C6B21]" />
                ))}
              </span>
              <span className="tabular-nums">
                {RESORT.googleReviews.rating} / 5 across {RESORT.googleReviews.reviewCount} reviews
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:divide-x md:divide-[#704E2A]/18">
            {RESORT.googleReviews.highlights.map((rev, i) => (
              <motion.article
                key={rev.author}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex flex-col justify-between md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="font-serif text-6xl leading-none text-[#9E3B2B]/35 block -mb-3"
                  >
                    &ldquo;
                  </span>
                  <p className="font-serif text-xl italic font-light leading-relaxed text-[#1C261F]">
                    {rev.text}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#704E2A]/15">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C261F]">
                    {rev.author}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#9E3B2B]">
                    {rev.occasion}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={RESORT.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#53493E] hover:text-[#9E3B2B] transition-colors"
            >
              Read More on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <HomeFAQ />

      <CTA />
    </>
  );
}
