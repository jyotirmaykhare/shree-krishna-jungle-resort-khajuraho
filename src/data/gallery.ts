export type GalleryCategory =
  | "All"
  | "Blue Hour"
  | "Lawns"
  | "Weddings"
  | "Rooms"
  | "Dining";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  caption: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Blue Hour",
  "Lawns",
  "Weddings",
  "Rooms",
  "Dining",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Twilight Floral Walkway",
    category: "Blue Hour",
    src: "/media/resort-wide-bluehour.jpg",
    caption: "Lantern-lit checkered pathway welcoming evening guests under the trees.",
  },
  {
    id: "g2",
    title: "Red-and-Cream Courtyard Lawn",
    category: "Lawns",
    src: "/media/resort-courtyard-hero.jpg",
    caption: "Signature illuminated balconies overlooking the open-air celebration lawn.",
  },
  {
    id: "g3",
    title: "Marigold Arch Entrance",
    category: "Weddings",
    src: "/media/frames/frame-048.jpg",
    caption: "Hand-dressed floral entrance arch guiding wedding guests to the lawn.",
  },
  {
    id: "g4",
    title: "Garden Cottage Veranda",
    category: "Rooms",
    src: "/media/frames/frame-024.jpg",
    caption: "Private tree-shaded cottage veranda lit softly at dusk.",
  },
  {
    id: "g5",
    title: "Evening Banquet Setup",
    category: "Dining",
    src: "/media/frames/frame-088.jpg",
    caption: "Candlelit lawn tables prepared for intimate dinners and receptions.",
  },
  {
    id: "g6",
    title: "Balcony View at Dusk",
    category: "Rooms",
    src: "/media/frames/frame-068.jpg",
    caption: "Warm string lights lining the heritage guestroom balconies.",
  },
  {
    id: "g7",
    title: "Procession Path",
    category: "Weddings",
    src: "/media/frames/frame-036.jpg",
    caption: "Ceremonial walkway dressed with brass lanterns and floral garlands.",
  },
  {
    id: "g8",
    title: "Lantern Glow in the Trees",
    category: "Blue Hour",
    src: "/media/frames/frame-012.jpg",
    caption: "String-lit canopy setting a calm mood right after sunset.",
  },
  {
    id: "g9",
    title: "Open-Air Lawn Reception",
    category: "Lawns",
    src: "/media/frames/frame-094.jpg",
    caption: "Expansive manicured lawn ready for sangeet, pheras, and receptions.",
  },
];
