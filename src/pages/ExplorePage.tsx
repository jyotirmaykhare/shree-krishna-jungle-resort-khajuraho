import { Clock, Compass, MapPin } from "lucide-react";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";
import { DESTINATIONS } from "../data/explore";
import { RESORT } from "../data/resort";

export default function ExplorePage() {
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

      <section className="section-spacing bg-sand px-6 md:px-10">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => (
            <article
              key={dest.id}
              className="overflow-hidden rounded-xl border border-[#704E2A]/20 bg-[#DDD1BC] shadow-sm flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1F2A24]">
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-1 flex-col">
                <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-terracotta">
                  {dest.category}
                </span>
                <h2 className="mt-2 font-serif text-2xl text-ocean">{dest.name}</h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3E463F] flex-1">
                  {dest.description}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-[#704E2A]/20 pt-4 text-xs text-[#5C554C]">
                  <p className="flex items-center gap-2">
                    <Compass className="h-3.5 w-3.5 text-amber-gold" />
                    {dest.distance} from resort · ~{dest.driveTime} drive
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-amber-gold" />
                    Best time: {dest.bestTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Embedded Map */}
      <section className="section-spacing bg-[#DDD1BC] border-t border-[#704E2A]/20 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-terracotta">
                Directions
              </span>
              <h2 className="mt-2 text-4xl font-light text-ocean">Find Our Courtyard</h2>
            </div>
            <p className="flex items-center gap-2 text-xs text-[#5C554C]">
              <MapPin className="h-4 w-4 text-amber-gold" />
              {RESORT.address}
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-[#704E2A]/25 shadow-lg aspect-[16/9] max-h-[480px] w-full bg-sand">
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
