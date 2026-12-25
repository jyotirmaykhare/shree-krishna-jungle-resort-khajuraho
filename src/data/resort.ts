export const RESORT = {
  name: "Shri Krishna Jungle Resort",
  shortName: "Shri Krishna",
  tagline: "Jungle Resort · Khajuraho",
  city: "Khajuraho",
  state: "Madhya Pradesh",
  postalCode: "471606",
  address: "Gandhi Chowk, By Pass Road, Sevagram, Khajuraho, MP 471606",
  phoneDisplay: "+91 62327 81184",
  phoneHref: "tel:+916232781184",
  whatsappNumber: "916232781184",
  email: "reservations@shrikrishnajungleresort.com",
  coordinates: {
    lat: 24.8418403,
    lng: 79.9286044,
    dms: `24°50'30.6"N 79°55'43.0"E`,
  },
  mapsSearchUrl: "https://maps.app.goo.gl/WQLnsDzdc4C8BXXQ9",
  mapsEmbedUrl:
    (import.meta.env.VITE_MAPS_EMBED_URL as string | undefined) ||
    "https://www.google.com/maps?q=24.8418403,79.9286044&z=17&output=embed",
  gaId: (import.meta.env.VITE_GA_ID as string | undefined) || "",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://www.facebook.com/people/Shreekrishnajungleresort-Hoteljungleresortkhajuraho/61555825492307/",
    whatsapp: "https://wa.me/916232781184",
  },
  googleReviews: {
    rating: "4.6",
    reviewCount: "320+",
    highlights: [
      {
        author: "Ananya Sharma",
        occasion: "Destination Wedding",
        rating: 5,
        text: "Beautiful lawn setup under the trees and warm hospitality from the entire team. Our guests loved staying together in the cottages.",
      },
      {
        author: "Rajesh Verma",
        occasion: "Family Stay",
        rating: 5,
        text: "Peaceful atmosphere just minutes from the Western Group of Temples. Clean AC rooms, delicious Bundelkhandi food, and attentive staff.",
      },
      {
        author: "Meera & Rohan Patel",
        occasion: "Anniversary Celebration",
        rating: 5,
        text: "The lantern-lit courtyard at dusk looks magical. Booking directly on WhatsApp was effortless and everything was arranged thoughtfully.",
      },
    ],
  },
  cancellationPolicy: [
    {
      window: "15 or more days before check-in",
      detail: "Full refund of advance deposit or one complimentary date reschedule within 6 months.",
    },
    {
      window: "7 to 14 days before check-in",
      detail: "50% of the advance deposit is refundable, or 100% credit toward a future stay.",
    },
    {
      window: "Less than 7 days before check-in / No-show",
      detail: "Advance deposit is non-refundable. Date changes may be requested subject to availability.",
    },
    {
      window: "Weddings, Group Buyouts & Peak Festivals",
      detail: "Custom booking terms apply — 30+ days notice is required for any rescheduling requests.",
    },
  ],
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
