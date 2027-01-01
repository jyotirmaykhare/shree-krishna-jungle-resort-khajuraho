import { ExternalLink, MapPin } from "lucide-react";
import { NEARBY_LANDMARKS, RESORT_NAP } from "../config/seoConfig";

export default function LocationAttractions() {
  return (
    <section
      id="location-attractions"
      aria-labelledby="location-heading"
      className="section-spacing bg-[#F3ECE0] border-y border-[#704E2A]/18 px-6 md:px-10 text-[#1C261F]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#704E2A]/20 pb-6">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
              Location &amp; Connectivity
            </span>
            <h2
              id="location-heading"
              className="mt-2 font-serif text-3xl font-light md:text-4xl text-[#1C261F]"
            >
              Nearby Attractions &amp; <span className="italic text-[#9E3B2B]">Drive Times</span>
            </h2>
          </div>

          <a
            href={RESORT_NAP.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1B4332] border-b border-[#1B4332]/40 pb-1 hover:border-[#9E3B2B] hover:text-[#9E3B2B] transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#9E3B2B]" />
            <span>Open Directions on Google Maps</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NEARBY_LANDMARKS.map((spot) => (
            <div
              key={spot.name}
              className="border border-[#704E2A]/20 bg-[#FAF6EF] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9E3B2B]">
                  {spot.distance} · {spot.driveTime}
                </p>
                <h3 className="mt-2 font-serif text-xl leading-snug text-[#1C261F]">
                  {spot.name}
                </h3>
              </div>
              <p className="mt-3 text-xs font-light leading-relaxed text-[#53493E]">
                {spot.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
