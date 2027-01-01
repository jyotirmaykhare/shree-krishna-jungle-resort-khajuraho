export type MealPlanCode = "EP" | "CP" | "MAP" | "AP";

export interface MealPlan {
  code: MealPlanCode;
  label: string;
  description: string;
  supplementPerGuestPerNight: number;
}

export interface RoomCategory {
  id: string;
  name: string;
  category: "Duplex" | "Suite";
  baseTariff: number;
  extraBedTariff: number;
  maxGuests: number;
  bedType: string;
  size: string;
  image: string;
  description: string;
  amenities: string[];
}

export const MEAL_PLANS: MealPlan[] = [
  {
    code: "EP",
    label: "EP — Room Only",
    description: "Accommodation only; dining billed à la carte.",
    supplementPerGuestPerNight: 0,
  },
  {
    code: "CP",
    label: "CP — Breakfast",
    description: "Daily freshly prepared morning breakfast.",
    supplementPerGuestPerNight: 450,
  },
  {
    code: "MAP",
    label: "MAP — Breakfast & Dinner",
    description: "Breakfast plus a hearty evening dinner.",
    supplementPerGuestPerNight: 1100,
  },
  {
    code: "AP",
    label: "AP — All Meals",
    description: "Breakfast, lunch, and dinner included.",
    supplementPerGuestPerNight: 1650,
  },
];

export const ROOMS: RoomCategory[] = [
  {
    id: "cottage-duplex-non-standard",
    name: "Cottage Duplex Non-Standard Room",
    category: "Duplex",
    baseTariff: 2000,
    extraBedTariff: 700,
    maxGuests: 2,
    bedType: "Double Bed + Balcony",
    size: "300 sq ft",
    image: "/media/resort/balcony-seating-view.webp",
    description:
      "Comfortable heritage cottage duplex room with terracotta balcony seating and peaceful garden courtyard views near the temples of Khajuraho.",
    amenities: [
      "Air-conditioned",
      "Double bed",
      "Terracotta balcony seating",
      "Free Wi-Fi",
      "Hot & cold shower",
      "Room service",
    ],
  },
  {
    id: "cottage-duplex-room",
    name: "Cottage Duplex Room",
    category: "Duplex",
    baseTariff: 2500,
    extraBedTariff: 800,
    maxGuests: 2,
    bedType: "King Bed",
    size: "340 sq ft",
    image: "/media/resort/room-deluxe-gold.jpg",
    description:
      "Our signature standard Cottage Duplex Room with warm golden lighting, restful king bedding, and garden-facing calm after a day of temple exploration.",
    amenities: [
      "Air-conditioned",
      "King-size bed",
      "Garden window view",
      "Free Wi-Fi",
      "Hot & cold shower",
      "Room service",
    ],
  },
  {
    id: "cottage-duplex-non-standard-suite",
    name: "Cottage Duplex Non-Standard Suite Room",
    category: "Suite",
    baseTariff: 5500,
    extraBedTariff: 1000,
    maxGuests: 3,
    bedType: "Double + Lounge Area",
    size: "460 sq ft",
    image: "/media/resort/suite-seating-lounge.jpg",
    description:
      "Generous duplex suite crafted for families and wedding guests to unwind together, featuring a warm seating lounge overlooking the courtyard.",
    amenities: [
      "Air-conditioned",
      "Dedicated sofa lounge",
      "Courtyard & lawn view",
      "Smart TV & Wi-Fi",
      "Tea & coffee kettle",
      "Wardrobe & luggage rack",
    ],
  },
  {
    id: "cottage-duplex-suite",
    name: "Cottage Duplex Suite Room",
    category: "Suite",
    baseTariff: 6000,
    extraBedTariff: 1100,
    maxGuests: 4,
    bedType: "Four-Poster Canopy Bed + Lounge",
    size: "540 sq ft",
    image: "/media/resort/room-cottage-canopy.jpg",
    description:
      "Our premier Cottage Duplex Suite featuring a classic carved four-poster canopy bed, spacious living lounge, and shaded garden veranda tucked beneath mature trees.",
    amenities: [
      "Four-poster canopy bed",
      "Private shaded veranda",
      "Air-conditioned",
      "Surrounded by trees",
      "Complimentary morning tea",
      "Priority concierge",
    ],
  },
];
