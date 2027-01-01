export interface Destination {
  id: string;
  name: string;
  distance: string;
  driveTime: string;
  bestTime: string;
  category: string;
  description: string;
  image: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "western-temples",
    name: "Western Group of Temples",
    distance: "2.5 km",
    driveTime: "8 mins",
    bestTime: "Early morning (6:30 AM) or late afternoon",
    category: "UNESCO Heritage",
    description:
      "Khajuraho's iconic 10th-century sandstone temples including Kandariya Mahadeva, celebrated worldwide for intricate carvings.",
    image: "/media/explore/western-temples.webp",
  },
  {
    id: "light-sound",
    name: "Sound & Light Show",
    distance: "2.6 km",
    driveTime: "8 mins",
    bestTime: "Evening sessions (English & Hindi)",
    category: "Culture",
    description:
      "An enchanting open-air narrative bringing the Chandela dynasty to life across the illuminated temple gardens.",
    image: "/media/explore/light-sound.webp",
  },
  {
    id: "eastern-southern",
    name: "Eastern & Southern Temple Groups",
    distance: "3.2 km",
    driveTime: "10 mins",
    bestTime: "Quiet mornings",
    category: "Heritage",
    description:
      "Serene Jain and Hindu temples known for calm courtyards, delicate sculptures, and fewer crowds.",
    image: "/media/explore/eastern-southern.webp",
  },
  {
    id: "raneh-falls",
    name: "Raneh Falls Canyon",
    distance: "20 km",
    driveTime: "30 mins",
    bestTime: "Post-monsoon & winter (Oct–Mar)",
    category: "Nature",
    description:
      "Dramatic volcanic rock canyon carved by the Ken River, glowing with pink, red, and grey crystalline granite cliffs.",
    image: "/media/explore/raneh-falls.webp",
  },
  {
    id: "panna-park",
    name: "Panna National Park",
    distance: "25 km",
    driveTime: "35 mins",
    bestTime: "Morning & afternoon jeep safaris (Oct–Jun)",
    category: "Wildlife Safari",
    description:
      "Thrilling tiger reserve and riverine forest offering safaris, birdlife, and scenic viewpoints over the Ken valley.",
    image: "/media/explore/panna-park.webp",
  },
  {
    id: "pandav-falls",
    name: "Pandav Falls & Caves",
    distance: "34 km",
    driveTime: "45 mins",
    bestTime: "Morning picnic hours (Sep–Feb)",
    category: "Scenic Escape",
    description:
      "A lush emerald amphitheater waterfall linked to the Mahabharata legend, surrounded by ancient rock shrines.",
    image: "/media/explore/pandav-falls.webp",
  },
];
