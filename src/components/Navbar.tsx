import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { RESORT, buildWhatsAppUrl } from "../data/resort";

const navItems = [
  { label: "Rooms", to: "/rooms" },
  { label: "Dining", to: "/dining" },
  { label: "Weddings", to: "/weddings-events" },
  { label: "Festivals", to: "/festivals" },
  { label: "Gallery", to: "/gallery" },
  { label: "Explore", to: "/explore" },
  { label: "Blog", to: "/blog" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Transparent ivory text only over the top of Home Hero;
  // Warm sunlit sandstone-glass bar (NO dark sticky bar!) everywhere else
  const overHero = isHome && !scrolled && !isOpen;

  return (
    <header
      id="navbar"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-150 ${
        overHero
          ? "bg-gradient-to-b from-[#1A241E]/55 to-transparent border-b border-transparent text-[#FAF6EF]"
          : "bg-[#EAE0CE]/95 backdrop-blur-md border-b border-[#704E2A]/20 shadow-[0_8px_28px_-14px_rgba(45,32,18,0.22)] text-[#1C261F]"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 md:px-10 ${
          overHero ? "py-3.5 md:py-5" : "py-3 md:py-3.5"
        }`}
      >
        <Link to="/" className="group flex flex-col leading-none shrink-0">
          <span
            className={`font-serif text-xl md:text-2xl tracking-[0.14em] uppercase ${
              overHero ? "text-[#FAF6EF]" : "text-[#1C261F]"
            }`}
          >
            {RESORT.shortName}
          </span>
          <span
            className={`mt-1 text-[9px] font-medium uppercase tracking-[0.3em] ${
              overHero ? "text-[#E7C658]" : "text-[#9E3B2B]"
            }`}
          >
            {RESORT.tagline}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main" className="hidden lg:flex items-center space-x-4 xl:space-x-6 whitespace-nowrap">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-200 ${
                  overHero
                    ? isActive
                      ? "text-[#E7C658] font-medium"
                      : "text-[#FAF6EF]/90 hover:text-[#E7C658]"
                    : isActive
                      ? "text-[#9E3B2B] font-semibold"
                      : "text-[#1C261F]/80 hover:text-[#9E3B2B]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={buildWhatsAppUrl(
              "Hello Shree Krishna Jungle Resort, I'd like to inquire about availability."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 ${
              overHero
                ? "border border-[#E7C658] bg-[#E7C658]/15 text-[#E7C658] hover:bg-[#E7C658] hover:text-[#1C261F]"
                : "bg-[#9E3B2B] text-[#FAF6EF] hover:bg-[#822F22]"
            }`}
          >
            Inquire
          </a>
          <Link
            to="/admin/login"
            className={`rounded-full border px-5 py-2 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-all duration-200 ${
              overHero
                ? "border-[#FAF6EF]/40 bg-[#FAF6EF]/10 text-[#FAF6EF] hover:border-[#E7C658] hover:text-[#E7C658]"
                : "border-[#704E2A]/35 bg-[#F3ECE0] text-[#1C261F] hover:border-[#9C6B21] hover:text-[#9C6B21]"
            }`}
          >
            Admin Login
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className={`lg:hidden p-1.5 ${overHero ? "text-[#FAF6EF]" : "text-[#1C261F]"}`}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
            className="lg:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain bg-[#EAE0CE] border-b border-[#704E2A]/25 px-6 py-5 flex flex-col items-center space-y-1 shadow-2xl"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex min-h-[44px] w-full items-center justify-center font-serif text-xl ${isActive ? "text-[#9E3B2B]" : "text-[#1C261F]"}`
              }
            >
              Home
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex min-h-[44px] w-full items-center justify-center font-serif text-xl ${isActive ? "text-[#9E3B2B]" : "text-[#1C261F]"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={buildWhatsAppUrl(
                "Hello Shree Krishna Jungle Resort, I'd like to inquire about availability."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[46px] w-full max-w-xs items-center justify-center rounded-full bg-[#9E3B2B] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6EF]"
            >
              Inquire on WhatsApp
            </a>
            <Link
              to="/admin/login"
              className="mt-1 inline-flex min-h-[44px] w-full max-w-xs items-center justify-center rounded-full border border-[#704E2A]/40 bg-[#F3ECE0] px-8 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1C261F]"
            >
              Admin Login
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
