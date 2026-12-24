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
  category: "Deluxe" | "Suite" | "Cottage";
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
    id: "ac-deluxe",
    name: "AC Deluxe Room",
    category: "Deluxe",
    baseTariff: 2800,
    extraBedTariff: 800,
    maxGuests: 2,
    bedType: "King Bed",
    size: "280 sq ft",
    image: "/media/frames/frame-001.jpg",
    description:
      "A cool, restful sanctuary for couples or solo travelers returning from the temples of Khajuraho, opening onto peaceful garden views.",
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
    id: "family-suite",
    name: "Family Suite",
    category: "Suite",
    baseTariff: 4200,
    extraBedTariff: 950,
    maxGuests: 4,
    bedType: "Double + Seating Area",
    size: "440 sq ft",
    image: "/media/resort-courtyard-hero.jpg",
    description:
      "Spacious suite crafted for families and wedding guests to unwind together, featuring a dedicated seating area overlooking the illuminated lawn.",
    amenities: [
      "Air-conditioned",
      "Dedicated seating area",
      "Courtyard & lawn view",
      "Smart TV & Wi-Fi",
      "Tea & coffee kettle",
      "Wardrobe & luggage rack",
    ],
  },
  {
    id: "garden-cottage",
    name: "Garden Cottage",
    category: "Cottage",
    baseTariff: 5500,
    extraBedTariff: 1100,
    maxGuests: 3,
    bedType: "King Bed + Veranda",
    size: "500 sq ft",
    image: "/media/frames/frame-024.jpg",
    description:
      "An independent cottage tucked amid mature trees with your own shaded veranda — ideal for romantic getaways and serene blue-hour evenings.",
    amenities: [
      "Private veranda",
      "Air-conditioned",
      "Surrounded by trees",
      "Quiet heritage interiors",
      "Complimentary morning tea",
      "Priority concierge",
    ],
  },
  {
    id: "heritage-courtyard-room",
    name: "Heritage Courtyard Room",
    category: "Deluxe",
    baseTariff: 3400,
    extraBedTariff: 850,
    maxGuests: 3,
    bedType: "Queen Bed + Balcony",
    size: "340 sq ft",
    image: "/media/frames/frame-068.jpg",
    description:
      "Situated along our signature red-and-cream balconies with warm dusk views straight across the floral walkway and celebration courtyard.",
    amenities: [
      "Balcony access",
      "Air-conditioned",
      "Courtyard views",
      "En-suite bath",
      "Work desk & Wi-Fi",
      "24/7 hot water",
    ],
  },
];
