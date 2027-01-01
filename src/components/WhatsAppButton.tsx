import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/resort";

export default function WhatsAppButton() {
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
      className="fixed z-50 inline-flex items-center gap-2 rounded-full bg-[#1E8E4E] px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white shadow-xl shadow-[#1C261F]/30 transition-all duration-300 hover:scale-105 hover:bg-[#197A42]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
