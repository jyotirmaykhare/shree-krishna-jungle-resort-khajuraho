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
    id: "new-year-dinner",
    title: "New Year's Eve Dinner",
    season: "31 December",
    priceLabel: "On Inquiry",
    description:
      "A relaxed year-end evening on the garden lawn with warm lighting, a freshly prepared dinner buffet, and comfortable family seating.",
    inclusions: [
      "Buffet dinner & warm beverages",
      "Soft background music on the lawn",
      "Garden seating & lighting",
    ],
    image: "/media/resort/wedding-arch-bluehour.webp",
  },
  {
    id: "diwali-stay",
    title: "Diwali Courtyard Stay",
    season: "October / November",
    priceLabel: "On Inquiry",
    description:
      "Spend a peaceful Diwali surrounded by lit walkways, earthen diyas, homemade sweets, and warm Bundelkhandi dinners with family.",
    inclusions: [
      "Simple diya & rangoli courtyard decor",
      "Home-style festive dinner",
      "Traditional sweets on arrival",
    ],
    image: "/media/resort/pathway-lights-dusk.webp",
  },
  {
    id: "holi-lawn",
    title: "Holi on the Lawn",
    season: "March",
    priceLabel: "On Inquiry",
    description:
      "Celebrate Holi outdoors on our sunny garden lawn with safe herbal colors, light refreshments, and a family lunch.",
    inclusions: [
      "Herbal gulal & open lawn space",
      "Thandai & festive snacks",
      "Freshly cooked lunch buffet",
    ],
    image: "/media/resort/lawn-garden-sunny.webp",
  },
  {
    id: "garden-dinner",
    title: "Private Garden Dinner",
    season: "Available with Prior Notice",
    priceLabel: "On Inquiry",
    description:
      "A quiet evening table arranged along our lit garden walkway with a simple home-style vegetarian meal.",
    inclusions: [
      "Reserved outdoor table",
      "Freshly prepared dinner menu",
      "Dedicated table service",
    ],
    image: "/media/resort/walkway-lit-trees.webp",
  },
];
