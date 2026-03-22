const menuData = [
  {
    id: 1,
    category: "Starters",
    emoji: "🥗",
    image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800&q=80",
    items: [
      { id: 101, name: "Veg Spring Rolls", price: 180, type: "veg", desc: "Crispy rolls stuffed with spiced veggies", image: "https://images.unsplash.com/photo-1600628421055-4d30de868b8f?w=400&q=80" },
      { id: 102, name: "Paneer Tikka", price: 260, type: "veg", desc: "Smoky marinated cottage cheese skewers", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80" },
      { id: 103, name: "Chicken Tikka", price: 320, type: "nonveg", desc: "Tandoor-grilled spiced chicken pieces", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80" },
      { id: 104, name: "Fish Fingers", price: 280, type: "nonveg", desc: "Golden fried fish with tartar sauce", image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=400&q=80" },
      { id: 105, name: "Hara Bhara Kebab", price: 200, type: "veg", desc: "Green pea & spinach patties", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
      { id: 106, name: "Chicken Wings", price: 350, type: "nonveg", desc: "Crispy wings tossed in spicy sauce", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80" },
    ]
  },
  {
    id: 2,
    category: "Soups",
    emoji: "🍲",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    items: [
      { id: 201, name: "Tomato Basil Soup", price: 150, type: "veg", desc: "Creamy roasted tomato with fresh basil", image: "https://images.unsplash.com/photo-1629778712393-4f316eee143e?w=400&q=80" },
      { id: 202, name: "Chicken Corn Soup", price: 180, type: "nonveg", desc: "Classic sweet corn chicken broth", image: "https://images.unsplash.com/photo-1588566565463-180a5b8f5abb?w=400&q=80" },
      { id: 203, name: "Mushroom Cream Soup", price: 170, type: "veg", desc: "Velvety wild mushroom bisque", image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&q=80" },
      { id: 204, name: "Hot & Sour Soup", price: 160, type: "nonveg", desc: "Tangy spicy soup with egg ribbons", image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80" },
    ]
  },
  {
    id: 3,
    category: "Main Course",
    emoji: "🍛",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    items: [
      { id: 301, name: "Butter Paneer Masala", price: 280, type: "veg", desc: "Rich creamy tomato-based paneer curry", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80" },
      { id: 302, name: "Dal Makhani", price: 220, type: "veg", desc: "Slow-cooked black lentils in butter", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80" },
      { id: 303, name: "Chicken Butter Masala", price: 360, type: "nonveg", desc: "Silky tomato cream chicken curry", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80" },
      { id: 304, name: "Mutton Rogan Josh", price: 420, type: "nonveg", desc: "Kashmiri aromatic slow-cooked mutton", image: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=80" },
      { id: 305, name: "Palak Tofu", price: 260, type: "veg", desc: "Creamy spinach gravy with soft tofu", image: "https://images.unsplash.com/photo-1645696301019-35adcc18b00e?w=400&q=80" },
      { id: 306, name: "Prawn Masala", price: 480, type: "nonveg", desc: "Spicy coastal prawn curry", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
    ]
  },
  {
    id: 4,
    category: "Biryanis",
    emoji: "🍚",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80",
    items: [
      { id: 401, name: "Veg Dum Biryani", price: 280, type: "veg", desc: "Fragrant basmati with mixed vegetables", image: "https://images.unsplash.com/photo-1645696301019-35adcc18b00e?w=400&q=80" },
      { id: 402, name: "Chicken Hyderabadi Biryani", price: 380, type: "nonveg", desc: "Dum-cooked spiced chicken biryani", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80" },
      { id: 403, name: "Mutton Biryani", price: 460, type: "nonveg", desc: "Tender mutton with saffron rice", image: "https://images.unsplash.com/photo-1633945274309-2c16c9320bea?w=400&q=80" },
      { id: 404, name: "Paneer Biryani", price: 320, type: "veg", desc: "Spiced cottage cheese layered biryani", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80" },
    ]
  },
  {
    id: 5,
    category: "Indian Breads",
    emoji: "🫓",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80",
    items: [
      { id: 501, name: "Butter Naan", price: 60, type: "veg", desc: "Soft leavened bread with butter", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80" },
      { id: 502, name: "Garlic Naan", price: 70, type: "veg", desc: "Naan topped with garlic & coriander", image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80" },
      { id: 503, name: "Lachha Paratha", price: 80, type: "veg", desc: "Flaky layered whole wheat bread", image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=400&q=80" },
      { id: 504, name: "Tandoori Roti", price: 50, type: "veg", desc: "Wholesome clay-oven baked roti", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80" },
    ]
  },
  {
    id: 6,
    category: "Rolls",
    emoji: "🌯",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80",
    items: [
      { id: 601, name: "Paneer Tikka Roll", price: 180, type: "veg", desc: "Grilled paneer wrapped in paratha", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80" },
      { id: 602, name: "Chicken Kathi Roll", price: 220, type: "nonveg", desc: "Spiced chicken wrapped in flaky bread", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=400&q=80" },
      { id: 603, name: "Egg Roll", price: 160, type: "nonveg", desc: "Egg omelette wrapped with veggies", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&q=80" },
      { id: 604, name: "Mixed Veg Roll", price: 160, type: "veg", desc: "Crunchy veggies with mint chutney roll", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80" },
    ]
  },
  {
    id: 7,
    category: "Drinks",
    emoji: "🥤",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80",
    items: [
      { id: 701, name: "Mango Lassi", price: 120, type: "veg", desc: "Thick yogurt mango smoothie", image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80" },
      { id: 702, name: "Fresh Lime Soda", price: 80, type: "veg", desc: "Zesty lime with sparkling soda", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
      { id: 703, name: "Cold Coffee", price: 140, type: "veg", desc: "Chilled whipped coffee blend", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80" },
      { id: 704, name: "Virgin Mojito", price: 150, type: "veg", desc: "Minty lime refresher with soda", image: "https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=400&q=80" },
      { id: 705, name: "Rose Sharbat", price: 90, type: "veg", desc: "Chilled rose syrup cooler", image: "https://images.unsplash.com/photo-1560508180-03f285f67ded?w=400&q=80" },
    ]
  },
  {
    id: 8,
    category: "Desserts",
    emoji: "🍮",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    items: [
      { id: 801, name: "Gulab Jamun", price: 120, type: "veg", desc: "Soft milk dumplings in rose syrup", image: "https://images.unsplash.com/photo-1601303516534-bf4f7b3e3df7?w=400&q=80" },
      { id: 802, name: "Chocolate Lava Cake", price: 200, type: "veg", desc: "Warm cake with molten choco centre", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80" },
      { id: 803, name: "Kulfi Falooda", price: 160, type: "veg", desc: "Traditional ice cream with falooda", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&q=80" },
      { id: 804, name: "Rasmalai", price: 140, type: "veg", desc: "Soft paneer in saffron milk", image: "https://images.unsplash.com/photo-1666400157228-cd2c54ee2f14?w=400&q=80" },
      { id: 805, name: "Tiramisu", price: 220, type: "veg", desc: "Italian coffee mascarpone dessert", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80" },
    ]
  }
];

export default menuData;