export const RESORT = {
  name: "Shree Krishna Jungle Resort",
  shortName: "Shree Krishna",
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
    // TODO: Add official @shreekrishnajungleresort Instagram URL once available
    instagram: "",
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
  cancellationPolicyMeta: {
    title: "Cancellation Policy",
    lastUpdated: "May 1, 2024",
    intro:
      "We understand that plans can change. Our cancellation policy is designed to be fair to our guests while allowing us time to rebook the rooms.",
    rulesHeading: "Standard Cancellation Rules",
  },
  cancellationPolicy: [
    {
      window: "Free Cancellation",
      detail:
        "Bookings canceled up to 48 hours before the standard check-in time (12:00 PM) will be eligible for a 100% refund of the advance paid.",
    },
    {
      window: "Partial Charge",
      detail:
        "Bookings canceled between 24 and 48 hours before check-in will incur a charge equivalent to 50% of the first night's room rate.",
    },
    {
      window: "Late Cancellation / No Show",
      detail:
        "Bookings canceled less than 24 hours before check-in, or in the case of a no-show, will incur a 100% charge of the first night's room rate.",
    },
  ],
};

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${RESORT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
