import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | Shree Krishna Jungle Resort"
        description="The page you were looking for could not be found."
        path="/404"
        noIndex
      />

      <section className="flex min-h-[70vh] items-center justify-center bg-sand px-6 py-24 text-center text-[#1C261F]">
        <div className="mx-auto max-w-lg border border-[#704E2A]/22 bg-[#F3ECE0] p-10 shadow-sm">
          <Compass className="mx-auto h-9 w-9 text-[#9E3B2B]" />
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9E3B2B]">
            Error 404
          </p>
          <h1 className="mt-2 font-serif text-4xl font-light text-[#1C261F]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm font-light leading-relaxed text-[#53493E]">
            The link you opened may have moved or no longer exists. Head back to explore our
            cottage duplex rooms, pure-veg dining, or wedding lawn in Khajuraho.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6EF] hover:bg-[#9E3B2B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return Home
            </Link>
            <Link
              to="/rooms"
              className="inline-flex items-center justify-center rounded-full border border-[#704E2A]/35 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C261F] hover:border-[#9E3B2B] hover:text-[#9E3B2B] transition-colors"
            >
              View Rooms
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
