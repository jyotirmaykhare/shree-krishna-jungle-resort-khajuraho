import { Link } from "react-router-dom";
import { ArrowRight, Clock, Compass, MapPin, MessageCircle } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { DESTINATIONS } from "../data/explore";
import { RESORT, buildWhatsAppUrl } from "../data/resort";

export default function ExplorePage() {
  const safariWhatsAppUrl = buildWhatsAppUrl(
    "Hello Shree Krishna Jungle Resort, I'd like help planning Khajuraho sightseeing or a Panna National Park safari transfer."
  );

  return (
    <>
      <SEO
        title="Khajuraho Tourism & Nearby Attractions"
        description="Explore UNESCO temples, Raneh Falls, Panna National Park, and Pandav Falls — all within easy reach of Shree Krishna Jungle Resort."
        path="/explore"
      />

      <PageHero
        eyebrow="Khajuraho Tourism"
        title="Temples, Waterfalls & Wildlife"
        subtitle="Stay minutes from the Western Group of Temples and set out effortlessly to Panna National Park and the canyons of Raneh Falls."
        image="/media/explore/western-temples.webp"
      />

      <section className="section-spacing bg-[#E8DFD0] px-6 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col overflow-hidden border border-[#704E2A]/22 bg-[#F3ECE0]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1C261F]">
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9E3B2B]">
                  {dest.category}
                </span>
                <h2 className="mt-2 font-serif text-2xl text-[#1C261F]">{dest.name}</h2>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#53493E]">
                  {dest.description}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-[#704E2A]/18 pt-4 text-xs text-[#53493E]">
                  <p className="flex items-center gap-2 tabular-nums">
                    <Compass className="h-3.5 w-3.5 text-[#9C6B21]" />
                    {dest.distance} from resort · ~{dest.driveTime} drive
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#9C6B21]" />
                    Best time: {dest.bestTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Safari & Sightseeing Help Band */}
        <div className="mx-auto mt-14 flex max-w-7xl flex-col items-start justify-between gap-6 border border-[#C9963B]/45 bg-[#1C261F] p-8 text-[#FAF6EF] md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E7C658]">
              Concierge Desk
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-[#FAF6EF]">
              Planning Panna Safari or Khajuraho Sightseeing?
            </h2>
            <p className="mt-1.5 max-w-xl text-xs font-light text-[#E8DFD0]/85">
              Ask our Front Desk for transfers, local guides, and early-morning safari timings before your stay.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={safariWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C9963B] px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C261F] transition-colors hover:bg-[#E7C658]"
            >
              <MessageCircle className="h-4 w-4" />
              Ask Front Desk
            </a>
            <Link
              to="/rooms"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#FAF6EF]/40 px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF6EF] transition-colors hover:border-[#E7C658] hover:text-[#E7C658]"
            >
              Explore Rooms
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="section-spacing border-t border-[#704E2A]/20 bg-[#DDD1BC] px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#9E3B2B]">
                Directions
              </span>
              <h2 className="mt-2 text-4xl font-light text-[#1C261F]">Find Our Courtyard</h2>
            </div>
            <p className="flex items-center gap-2 text-xs text-[#53493E]">
              <MapPin className="h-4 w-4 text-[#9C6B21]" />
              {RESORT.address}
            </p>
          </div>
          <div className="aspect-[16/9] max-h-[480px] w-full overflow-hidden border border-[#704E2A]/25 bg-[#F3ECE0] shadow-lg">
            <iframe
              title="Shree Krishna Jungle Resort Location Map"
              src={RESORT.mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
