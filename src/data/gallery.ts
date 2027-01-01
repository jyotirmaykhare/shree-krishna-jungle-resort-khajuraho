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
  "Weddings",
  "Blue Hour",
  "Lawns",
  "Rooms",
  "Dining",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Featured Blue Hour & Weddings
  {
    id: "g1",
    title: "Curved Pathway at Dusk",
    category: "Blue Hour",
    src: "/media/resort/pathway-lights-dusk.webp",
    caption: "Warm LED-lined sandstone walkway winding beneath the towering shade trees.",
  },
  {
    id: "g2",
    title: "Wedding Floral Entrance Arch",
    category: "Weddings",
    src: "/media/resort/wedding-arch-bluehour.webp",
    caption: "Grand draped floral archway illuminated against the twilight sky.",
  },
  {
    id: "g3",
    title: "Fairy-Light Wedding Tunnel",
    category: "Weddings",
    src: "/media/resort/wedding-tunnel-lights.jpg",
    caption: "Peach-draped ceremonial corridor glowing with hundreds of warm fairy lights.",
  },
  {
    id: "g4",
    title: "Lit Tree-Lined Walkway",
    category: "Blue Hour",
    src: "/media/resort/walkway-lit-trees.webp",
    caption: "Lantern-lit path leading guests gently between the cottages and lawn.",
  },
  {
    id: "g5",
    title: "Canopy Four-Poster Suite",
    category: "Rooms",
    src: "/media/resort/room-cottage-canopy.jpg",
    caption: "Classic carved wooden four-poster bed dressed in warm gold linen.",
  },
  {
    id: "g6",
    title: "Red-and-Cream Resort Facade",
    category: "Lawns",
    src: "/media/resort/resort-facade-sunny.webp",
    caption: "Our signature terracotta-and-cream balconies overlooking the manicured green lawn.",
  },
  {
    id: "g7",
    title: "Grand Draped Reception Tunnel",
    category: "Weddings",
    src: "/media/resort/wedding-tunnel-wide.webp",
    caption: "Full view of the evening wedding aisle dressed for receptions and sangeet.",
  },
  {
    id: "g8",
    title: "Reception Pavilion at Night",
    category: "Blue Hour",
    src: "/media/resort/reception-night-glow.webp",
    caption: "Glowing welcome pavilion framed by warm lawn lanterns after sunset.",
  },
  {
    id: "g9",
    title: "Evening Arrival Pavilion",
    category: "Blue Hour",
    src: "/media/resort/reception-pavilion-dusk.webp",
    caption: "Spacious lit veranda welcoming evening guests and wedding arrivals.",
  },
  {
    id: "g10",
    title: "Balconies Framed by Mango Trees",
    category: "Blue Hour",
    src: "/media/resort/balconies-trees-dusk.webp",
    caption: "Soft evening light across our cream-and-terracotta guestroom balconies.",
  },
  // Rooms
  {
    id: "g11",
    title: "Cottage Duplex Room",
    category: "Rooms",
    src: "/media/resort/room-deluxe-gold.jpg",
    caption: "Warm golden lighting and restful king bedding in our Cottage Duplex Room.",
  },
  {
    id: "g12",
    title: "Cottage Duplex Non-Standard Suite Lounge",
    category: "Rooms",
    src: "/media/resort/suite-seating-lounge.jpg",
    caption: "Plush seating lounge crafted for families and wedding groups to unwind together.",
  },
  {
    id: "g13",
    title: "Welcome Swan King Room",
    category: "Rooms",
    src: "/media/resort/room-deluxe-swans.jpg",
    caption: "Freshly prepared guestroom featuring crisp linen and welcoming touches.",
  },
  {
    id: "g14",
    title: "Heritage Double Bedroom",
    category: "Rooms",
    src: "/media/resort/room-heritage-double.jpg",
    caption: "Peaceful double room with warm bedside lamps and classic wood headboard.",
  },
  {
    id: "g15",
    title: "Vine-Framed Cottage Veranda",
    category: "Rooms",
    src: "/media/resort/cottage-veranda-vines.webp",
    caption: "Private cottage entrance draped in greenery with morning tea seating.",
  },
  {
    id: "g16",
    title: "Brick Cottage Entrance",
    category: "Rooms",
    src: "/media/resort/cottage-doorway-brick.webp",
    caption: "Distinctive red-brick cottage facade tucked beside mature garden trees.",
  },
  // Lawns & Architecture
  {
    id: "g17",
    title: "Celebration Lawn & Path",
    category: "Lawns",
    src: "/media/resort/lawn-garden-sunny.webp",
    caption: "Expansive manicured wedding lawn bordered by our patterned walkway.",
  },
  {
    id: "g18",
    title: "Balcony Tea Seating",
    category: "Lawns",
    src: "/media/resort/balcony-seating-view.webp",
    caption: "Sculpted terracotta baluster balcony looking out across the gardens.",
  },
  {
    id: "g19",
    title: "Terracotta Stairs & Palms",
    category: "Lawns",
    src: "/media/resort/cottages-terracotta-stairs.webp",
    caption: "Handcrafted red-and-cream staircases rising past lush palms.",
  },
  {
    id: "g20",
    title: "Shiva Garden Roundabout",
    category: "Lawns",
    src: "/media/resort/garden-buddha-circle.webp",
    caption: "Tranquil circular green garden centerpiece surrounding the meditative Lord Shiva statue.",
  },
  {
    id: "g21",
    title: "Resort Entrance Landmark",
    category: "Lawns",
    src: "/media/resort/resort-sign-entrance.webp",
    caption: "Welcome to Hotel Shree Krishna Jungle Resort, Khajuraho.",
  },
  {
    id: "g22",
    title: "Curved Garden Walkway",
    category: "Lawns",
    src: "/media/resort/walkway-garden-day.webp",
    caption: "Sunlit patterned pathway leading straight toward the main courtyard.",
  },
  {
    id: "g23",
    title: "Courtyard Facade Entrance",
    category: "Lawns",
    src: "/media/resort/courtyard-facade.webp",
    caption: "Classic red-and-cream architecture lining the shaded courtyard drive.",
  },
  {
    id: "g24",
    title: "Upper Balcony Lawn View",
    category: "Lawns",
    src: "/media/resort/balcony-cottages-view.webp",
    caption: "Elevated view across the tree-shaded cottages and garden path.",
  },
  {
    id: "g25",
    title: "Terracotta Veranda Detail",
    category: "Lawns",
    src: "/media/resort/terracotta-veranda-detail.webp",
    caption: "Signature handcrafted clay balusters framing the brick cottage veranda.",
  },
  {
    id: "g26",
    title: "Shaded Veranda Corridor",
    category: "Lawns",
    src: "/media/resort/veranda-corridor.webp",
    caption: "Wide cool corridor linking the guestrooms with outdoor seating.",
  },
  // Dining & Lounge
  {
    id: "g27",
    title: "The Courtyard Kitchen",
    category: "Dining",
    src: "/media/resort/dining-hall-warm.jpg",
    caption: "Sunlit indoor restaurant hall featuring our signature terracotta pillar accents.",
  },
  {
    id: "g28",
    title: "Restaurant Garden View",
    category: "Dining",
    src: "/media/resort/dining-hall-wide.jpg",
    caption: "Spacious dining seating looking out toward the lush resort trees.",
  },
  {
    id: "g29",
    title: "Intimate Dining Table",
    category: "Dining",
    src: "/media/resort/dining-table-intimate.jpg",
    caption: "Freshly set hardwood table prepared for family lunches and dinners.",
  },
  {
    id: "g30",
    title: "Reception Cane Lounge",
    category: "Dining",
    src: "/media/resort/lobby-lounge.jpg",
    caption: "Bright welcoming indoor lounge with classic wooden cane seating.",
  },
];
