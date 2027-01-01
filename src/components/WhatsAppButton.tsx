import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { buildWhatsAppUrl } from "../data/resort";

export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const isRooms = pathname === "/rooms";
  const url = buildWhatsAppUrl(
    "Hello Shree Krishna Jungle Resort, I'd like to inquire about rooms, dining, or an event."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Shree Krishna Jungle Resort"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        right: "max(1rem, env(safe-area-inset-right))",
      }}
      className={`fixed z-50 min-h-[44px] items-center gap-2 border border-[#E7C658]/40 bg-[#1B4332] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] shadow-xl shadow-[#1C261F]/30 transition-all duration-200 hover:bg-[#143326] hover:border-[#E7C658] ${
        isRooms ? "hidden lg:inline-flex" : "inline-flex"
      }`}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
