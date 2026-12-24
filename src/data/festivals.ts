export interface FestivalEvent {
  id: string;
  title: string;
  season: string;
  priceLabel: string;
  description: string;
  inclusions: string[];
  image: string;
}

export const FESTIVALS: FestivalEvent[] = [
  {
    id: "new-year-gala",
    title: "New Year's Eve Gala",
    season: "31 December",
    priceLabel: "₹3,500 / couple onwards",
    description:
      "Ring in the new year beneath the stars with a grand courtyard gala, live DJ, bonfire corners, and midnight countdown.",
    inclusions: [
      "Gala buffet dinner & welcome drinks",
      "DJ night & open-air dance floor",
      "Warm bonfire & fireworks countdown",
    ],
    image: "/media/resort-wide-bluehour.jpg",
  },
  {
    id: "diwali-glow",
    title: "Diwali Festival Retreat",
    season: "October / November",
    priceLabel: "₹5,200 / night package",
    description:
      "Experience hundreds of earthen diyas along our balconies and floral walkway with festive sweets and family dining.",
    inclusions: [
      "Traditional diya & rangoli courtyard decor",
      "Festive Bundelkhandi thali dinner",
      "Mithai welcome hamper in room",
    ],
    image: "/media/resort-courtyard-hero.jpg",
  },
  {
    id: "holi-lawn",
    title: "Holi Celebration on the Lawn",
    season: "March",
    priceLabel: "₹1,800 / guest",
    description:
      "Play safe herbal colors on our lush garden lawn with chilled thandai, dhol beats, and authentic festive snacks.",
    inclusions: [
      "Organic gulal & floral shower",
      "Live dhol & Bollywood music",
      "Chilled thandai, gujiya & lunch spread",
    ],
    image: "/media/frames/frame-094.jpg",
  },
  {
    id: "live-music",
    title: "Live Music Evenings",
    season: "Select Weekends",
    priceLabel: "₹950 / guest cover",
    description:
      "Acoustic folk and classical melodies echoing softly across the lantern-lit lawn while you savor warm tandoor plates.",
    inclusions: [
      "Acoustic artist performance (7:30–10 PM)",
      "Reserved courtyard lawn table",
      "Redeemable dining & beverage cover",
    ],
    image: "/media/frames/frame-088.jpg",
  },
  {
    id: "dj-nights",
    title: "Private DJ Nights",
    season: "By Request & Festivals",
    priceLabel: "Custom package",
    description:
      "High-energy evening celebrations with curated sound, warm architectural lighting, and late-night mocktail bar.",
    inclusions: [
      "Professional sound & lighting rig",
      "Lawn dance deck setup",
      "Dedicated snack & beverage counter",
    ],
    image: "/media/frames/frame-048.jpg",
  },
  {
    id: "special-dinners",
    title: "Royal Lantern Dinners",
    season: "Available Daily (Prior Notice)",
    priceLabel: "₹2,400 / couple",
    description:
      "A private candlelit table arranged in the quiet corner of the garden with a customized multi-course chef menu.",
    inclusions: [
      "Private lantern & floral table styling",
      "4-course curated veg or non-veg menu",
      "Dedicated hospitality attendant",
    ],
    image: "/media/frames/frame-024.jpg",
  },
];
