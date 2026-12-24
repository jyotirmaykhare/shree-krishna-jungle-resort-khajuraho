export type MenuCategory = "Veg" | "Non-Veg" | "Bundelkhandi Specials" | "Beverages";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  signature?: boolean;
}

export const DINING_INFO = {
  name: "The Courtyard Kitchen",
  subtitle: "Regional Bundelkhandi warmth paired with classic Indian dining",
  timings: [
    { service: "Breakfast", time: "7:30 AM – 10:30 AM" },
    { service: "Lunch", time: "12:30 PM – 3:30 PM" },
    { service: "Evening Tea & Snacks", time: "4:30 PM – 6:30 PM" },
    { service: "Dinner", time: "7:30 PM – 10:30 PM" },
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "Veg",
  "Non-Veg",
  "Bundelkhandi Specials",
  "Beverages",
];

export const MENU_ITEMS: MenuItem[] = [
  // Veg
  {
    id: "v1",
    name: "Paneer Lababdar",
    category: "Veg",
    price: 340,
    description: "Soft cottage cheese simmered in a rich tomato-cashew gravy.",
    signature: true,
  },
  {
    id: "v2",
    name: "Dal Tadka",
    category: "Veg",
    price: 220,
    description: "Yellow lentils tempered with ghee, cumin, garlic, and red chilies.",
  },
  {
    id: "v3",
    name: "Subz Diwani Handi",
    category: "Veg",
    price: 290,
    description: "Seasonal garden vegetables slow-cooked in spiced aromatic cream.",
  },
  {
    id: "v4",
    name: "Jeera Rice & Tawa Roti Basket",
    category: "Veg",
    price: 210,
    description: "Fragrant basmati cumin rice paired with freshly puffed wheat rotis.",
  },
  // Non-Veg
  {
    id: "nv1",
    name: "Royal Butter Chicken",
    category: "Non-Veg",
    price: 420,
    description: "Char-grilled chicken folded into velvety smoked tomato butter sauce.",
    signature: true,
  },
  {
    id: "nv2",
    name: "Mutton Rogan Josh",
    category: "Non-Veg",
    price: 540,
    description: "Tender slow-braised mutton infused with whole Kashmiri spices.",
  },
  {
    id: "nv3",
    name: "Chicken Tikka Angara",
    category: "Non-Veg",
    price: 390,
    description: "Smoky yogurt-marinated skewers roasted over glowing charcoal.",
  },
  {
    id: "nv4",
    name: "Egg Curry Masala",
    category: "Non-Veg",
    price: 260,
    description: "Homestyle boiled eggs simmered in roasted onion-tomato masala.",
  },
  // Bundelkhandi Specials
  {
    id: "b1",
    name: "Bundeli Kadhi Pakora",
    category: "Bundelkhandi Specials",
    price: 260,
    description: "Tangy gram-flour curry tempered with fenugreek, garlic, and crisp pakoras.",
    signature: true,
  },
  {
    id: "b2",
    name: "Bafla & Dal Thali",
    category: "Bundelkhandi Specials",
    price: 360,
    description: "Traditional ghee-dipped wheat baflas served with spiced dal and chutney.",
    signature: true,
  },
  {
    id: "b3",
    name: "Sannatta Raita & Bharta",
    category: "Bundelkhandi Specials",
    price: 240,
    description: "Smoky roasted brinjal bharta paired with spiced mint-boondi raita.",
  },
  {
    id: "b4",
    name: "Khajuraho Sweet Malpua",
    category: "Bundelkhandi Specials",
    price: 190,
    description: "Warm saffron-syrup pancakes topped with pistachio and rabri.",
  },
  // Beverages
  {
    id: "d1",
    name: "Masala Kulhad Chai",
    category: "Beverages",
    price: 60,
    description: "Cardamom and ginger milk tea served steaming in earthen clay cups.",
    signature: true,
  },
  {
    id: "d2",
    name: "Fresh Lime Soda",
    category: "Beverages",
    price: 90,
    description: "Chilled sweet, salted, or spiced sparkling lime refresher.",
  },
  {
    id: "d3",
    name: "Kesariya Lassi",
    category: "Beverages",
    price: 130,
    description: "Thick hand-churned yogurt topped with saffron strands and almonds.",
  },
  {
    id: "d4",
    name: "Mint Cucumber Cooler",
    category: "Beverages",
    price: 140,
    description: "Crisp garden mocktail crafted for warm Khajuraho afternoons.",
  },
];
