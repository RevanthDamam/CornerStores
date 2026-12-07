import type { ApiShop, ApiShopItem } from "@/lib/api";

export interface DemoReview {
  id: string;
  shopId: string;
  author: string;
  rating: number;
  recommendedItem: string;
  comment: string;
  createdAt: string;
}

export const KURNOOL_DEMO_SHOPS: ApiShop[] = [
  {
    id: "sample-kurnool-bakery",
    owner_id: "sample-data",
    name: "Kondareddy Hearth Bakery",
    category: "Bakery",
    address: "Near Kondareddy Buruzu, Old Town, Kurnool, AP 518001",
    description: "Wood-fired sourdoughs, ghee-roasted rusks, and evening puffs baked fresh near Kondareddy Buruzu.",
    image: null,
    rating: 4.8,
    price_level: "₹",
    is_open: true,
    phone: "+91 8518 224 108",
    latitude: 15.8332,
    longitude: 78.0468,
  },
  {
    id: "sample-kurnool-cafe",
    owner_id: "sample-data",
    name: "Tungabhadra Filter Coffee House",
    category: "Cafe",
    address: "Gayatri Estate, Main Road, Kurnool, AP 518002",
    description: "Traditional brass-filter Chikmagalur coffee, cold brews, and warm millet snacks.",
    image: null,
    rating: 4.7,
    price_level: "₹",
    is_open: true,
    phone: "+91 8518 231 945",
    latitude: 15.8224,
    longitude: 78.0341,
  },
  {
    id: "sample-kurnool-restaurant",
    owner_id: "sample-data",
    name: "Rayalaseema Spice Kitchen",
    category: "Restaurant",
    address: "C Camp Road, Opposite Medical College, Kurnool, AP 518002",
    description: "Authentic Rayalaseema ragi sangati, natu kodi pulusu, and fiery uggani bajji.",
    image: null,
    rating: 4.9,
    price_level: "₹₹",
    is_open: true,
    phone: "+91 8518 255 320",
    latitude: 15.8178,
    longitude: 78.0295,
  },
  {
    id: "sample-kurnool-grocery",
    owner_id: "sample-data",
    name: "Nandyal Gate Organics & Provisions",
    category: "Grocery",
    address: "Nandyal Checkpost Road, Kurnool, AP 518004",
    description: "Farm-fresh Kurnool sona masoori rice, cold-pressed groundnut oil, and local millets.",
    image: null,
    rating: 4.6,
    price_level: "₹",
    is_open: true,
    phone: "+91 8518 240 771",
    latitude: 15.8125,
    longitude: 78.0512,
  },
];

export const KURNOOL_DEMO_ITEMS: Record<string, ApiShopItem[]> = {
  "sample-kurnool-bakery": [
    { id: "item-kb-1", shop_id: "sample-kurnool-bakery", name: "Ghee Masala Rusk", price: 120, description: "Crisp twice-baked cardamom and ghee rusks.", image: null },
    { id: "item-kb-2", shop_id: "sample-kurnool-bakery", name: "Classic Veg Puff", price: 35, description: "Flaky puff pastry stuffed with spiced potato and peas.", image: null },
    { id: "item-kb-3", shop_id: "sample-kurnool-bakery", name: "Almond Honey Croissant", price: 95, description: "Buttery laminated croissant glazed with local forest honey.", image: null },
    { id: "item-kb-4", shop_id: "sample-kurnool-bakery", name: "Ragi Chocolate Muffin", price: 75, description: "Wholesome finger-millet muffin with dark chocolate chunks.", image: null },
    { id: "item-kb-5", shop_id: "sample-kurnool-bakery", name: "Garlic Herb Sourdough Loaf", price: 180, description: "Slow-fermented 24-hour sourdough with roasted garlic.", image: null },
    { id: "item-kb-6", shop_id: "sample-kurnool-bakery", name: "Osmania Salt Biscuits (250g)", price: 110, description: "Melt-in-the-mouth sweet-and-salty tea biscuits.", image: null },
  ],
  "sample-kurnool-cafe": [
    { id: "item-kc-1", shop_id: "sample-kurnool-cafe", name: "Brass Filter Kaapi", price: 45, description: "80:20 Chikmagalur Arabica-chicory decoction with frothy milk.", image: null },
    { id: "item-kc-2", shop_id: "sample-kurnool-cafe", name: "Jaggery Cold Coffee", price: 110, description: "Chilled espresso blended with organic palm jaggery.", image: null },
    { id: "item-kc-3", shop_id: "sample-kurnool-cafe", name: "Kurnool Mirchi Toastie", price: 85, description: "Grilled sourdough with melted cheese and mild green chilli.", image: null },
    { id: "item-kc-4", shop_id: "sample-kurnool-cafe", name: "Cardamom Bun Maskaa", price: 60, description: "Warm sweet bun slathered with cultured white butter.", image: null },
    { id: "item-kc-5", shop_id: "sample-kurnool-cafe", name: "Iced Ginger Lemon Fizz", price: 90, description: "Sparkling house-brewed ginger ale with fresh lime.", image: null },
    { id: "item-kc-6", shop_id: "sample-kurnool-cafe", name: "Millet Banana Bread", price: 95, description: "Moist jowar-banana slice toasted to order.", image: null },
  ],
  "sample-kurnool-restaurant": [
    { id: "item-kr-1", shop_id: "sample-kurnool-restaurant", name: "Ragi Sangati & Natu Kodi", price: 280, description: "Traditional finger-millet balls with country chicken curry.", image: null },
    { id: "item-kr-2", shop_id: "sample-kurnool-restaurant", name: "Uggani & Mirchi Bajji", price: 90, description: "Tempered puffed rice served with crisp stuffed chilli fritters.", image: null },
    { id: "item-kr-3", shop_id: "sample-kurnool-restaurant", name: "Kurnool Kodi Pulao", price: 260, description: "Fragrant short-grain pulao cooked with roasted spices.", image: null },
    { id: "item-kr-4", shop_id: "sample-kurnool-restaurant", name: "Jonna Rotte & Gutti Vankaya", price: 170, description: "Hand-patted sorghum flatbread with stuffed brinjal curry.", image: null },
    { id: "item-kr-5", shop_id: "sample-kurnool-restaurant", name: "Gongura Mutton Fry", price: 340, description: "Tangy sorrel-leaf sautéed tender mutton.", image: null },
    { id: "item-kr-6", shop_id: "sample-kurnool-restaurant", name: "Rayalaseema Paya Soup", price: 190, description: "Slow-simmered spiced bone broth.", image: null },
    { id: "item-kr-7", shop_id: "sample-kurnool-restaurant", name: "Double Ka Meetha", price: 110, description: "Saffron-infused bread pudding topped with pistachios.", image: null },
  ],
  "sample-kurnool-grocery": [
    { id: "item-kg-1", shop_id: "sample-kurnool-grocery", name: "Kurnool Sona Masoori Rice (5kg)", price: 340, description: "Aged lightweight aromatic everyday rice.", image: null },
    { id: "item-kg-2", shop_id: "sample-kurnool-grocery", name: "Cold-Pressed Groundnut Oil (1L)", price: 260, description: "Wood-pressed unrefined peanut oil from local farms.", image: null },
    { id: "item-kg-3", shop_id: "sample-kurnool-grocery", name: "Organic Foxtail Millet (1kg)", price: 135, description: "Unpolished korra millet rich in fiber.", image: null },
    { id: "item-kg-4", shop_id: "sample-kurnool-grocery", name: "Guntur & Kurnool Chilli Powder (500g)", price: 180, description: "Sun-dried stone-ground red chilli powder.", image: null },
    { id: "item-kg-5", shop_id: "sample-kurnool-grocery", name: "Farmhouse Buffalo Ghee (500ml)", price: 420, description: "Granular aromatic bilona-churned ghee.", image: null },
    { id: "item-kg-6", shop_id: "sample-kurnool-grocery", name: "Palm Jaggery Blocks (500g)", price: 115, description: "Unbleached natural sweetener.", image: null },
  ],
};

export const KURNOOL_DEMO_REVIEWS: Record<string, DemoReview[]> = {
  "sample-kurnool-bakery": [
    { id: "rev-kb-1", shopId: "sample-kurnool-bakery", author: "Ananya R.", rating: 5, recommendedItem: "Ghee Masala Rusk", comment: "The Ghee Masala Rusk is crisp, aromatic, and pairs wonderfully with evening tea.", createdAt: "2026-11-18" },
    { id: "rev-kb-2", shopId: "sample-kurnool-bakery", author: "Karthik V.", rating: 5, recommendedItem: "Classic Veg Puff", comment: "Hot Classic Veg Puff straight out of the oven at 5 PM is unbeatable in Old Town.", createdAt: "2026-11-21" },
    { id: "rev-kb-3", shopId: "sample-kurnool-bakery", author: "Sneha M.", rating: 4, recommendedItem: "Almond Honey Croissant", comment: "Loved the flaky layers on the Almond Honey Croissant, not overly sweet.", createdAt: "2026-11-25" },
    { id: "rev-kb-4", shopId: "sample-kurnool-bakery", author: "Prashanth K.", rating: 5, recommendedItem: "Ragi Chocolate Muffin", comment: "Ragi Chocolate Muffin is my go-to guilt-free snack for kids.", createdAt: "2026-11-29" },
    { id: "rev-kb-5", shopId: "sample-kurnool-bakery", author: "Deepika S.", rating: 5, recommendedItem: "Osmania Salt Biscuits (250g)", comment: "Osmania Salt Biscuits melt in the mouth. Always grab two boxes.", createdAt: "2026-12-02" },
  ],
  "sample-kurnool-cafe": [
    { id: "rev-kc-1", shopId: "sample-kurnool-cafe", author: "Vikram N.", rating: 5, recommendedItem: "Brass Filter Kaapi", comment: "Authentic Brass Filter Kaapi with thick froth and strong chicory aroma.", createdAt: "2026-11-15" },
    { id: "rev-kc-2", shopId: "sample-kurnool-cafe", author: "Meghana P.", rating: 5, recommendedItem: "Jaggery Cold Coffee", comment: "Jaggery Cold Coffee is refreshing in Kurnool's afternoon heat without refined sugar.", createdAt: "2026-11-19" },
    { id: "rev-kc-3", shopId: "sample-kurnool-cafe", author: "Rohan T.", rating: 4, recommendedItem: "Kurnool Mirchi Toastie", comment: "Kurnool Mirchi Toastie has a great spicy kick and crunchy sourdough crust.", createdAt: "2026-11-24" },
    { id: "rev-kc-4", shopId: "sample-kurnool-cafe", author: "Divya L.", rating: 5, recommendedItem: "Cardamom Bun Maskaa", comment: "Warm Cardamom Bun Maskaa with filter coffee is the best breakfast combo.", createdAt: "2026-11-30" },
    { id: "rev-kc-5", shopId: "sample-kurnool-cafe", author: "Siddharth B.", rating: 5, recommendedItem: "Millet Banana Bread", comment: "Millet Banana Bread is super moist and tastes homemade.", createdAt: "2026-12-03" },
  ],
  "sample-kurnool-restaurant": [
    { id: "rev-kr-1", shopId: "sample-kurnool-restaurant", author: "Harsha G.", rating: 5, recommendedItem: "Ragi Sangati & Natu Kodi", comment: "Best Ragi Sangati & Natu Kodi in Kurnool—authentic Rayalaseema spice level.", createdAt: "2026-11-14" },
    { id: "rev-kr-2", shopId: "sample-kurnool-restaurant", author: "Pooja C.", rating: 5, recommendedItem: "Uggani & Mirchi Bajji", comment: "Uggani & Mirchi Bajji is light, tangy, and served piping hot.", createdAt: "2026-11-20" },
    { id: "rev-kr-3", shopId: "sample-kurnool-restaurant", author: "Nikhil D.", rating: 5, recommendedItem: "Kurnool Kodi Pulao", comment: "Kurnool Kodi Pulao is packed with flavor and tender chicken pieces.", createdAt: "2026-11-26" },
    { id: "rev-kr-4", shopId: "sample-kurnool-restaurant", author: "Lavanya K.", rating: 4, recommendedItem: "Jonna Rotte & Gutti Vankaya", comment: "Soft Jonna Rotte with rich Gutti Vankaya gravy—feels like a home meal.", createdAt: "2026-12-01" },
    { id: "rev-kr-5", shopId: "sample-kurnool-restaurant", author: "Arjun M.", rating: 5, recommendedItem: "Gongura Mutton Fry", comment: "Gongura Mutton Fry has the perfect tangy punch. Must-try for meat lovers.", createdAt: "2026-12-04" },
    { id: "rev-kr-6", shopId: "sample-kurnool-restaurant", author: "Swathi R.", rating: 5, recommendedItem: "Double Ka Meetha", comment: "Ended our dinner with Double Ka Meetha—rich saffron flavor and not too heavy.", createdAt: "2026-12-05" },
  ],
  "sample-kurnool-grocery": [
    { id: "rev-kg-1", shopId: "sample-kurnool-grocery", author: "Suresh P.", rating: 5, recommendedItem: "Kurnool Sona Masoori Rice (5kg)", comment: "Kurnool Sona Masoori Rice cooks fluffy every single time, genuinely aged.", createdAt: "2026-11-16" },
    { id: "rev-kg-2", shopId: "sample-kurnool-grocery", author: "Padma V.", rating: 5, recommendedItem: "Cold-Pressed Groundnut Oil (1L)", comment: "Pure Cold-Pressed Groundnut Oil with real nutty aroma—no adulteration.", createdAt: "2026-11-22" },
    { id: "rev-kg-3", shopId: "sample-kurnool-grocery", author: "Chaitanya K.", rating: 4, recommendedItem: "Organic Foxtail Millet (1kg)", comment: "Clean, stone-free Organic Foxtail Millet at a fair price.", createdAt: "2026-11-27" },
    { id: "rev-kg-4", shopId: "sample-kurnool-grocery", author: "Lakshmi N.", rating: 5, recommendedItem: "Farmhouse Buffalo Ghee (500ml)", comment: "Farmhouse Buffalo Ghee has great granular texture and authentic aroma.", createdAt: "2026-12-01" },
    { id: "rev-kg-5", shopId: "sample-kurnool-grocery", author: "Mahesh R.", rating: 5, recommendedItem: "Guntur & Kurnool Chilli Powder (500g)", comment: "Vibrant color and balanced heat in their stone-ground Chilli Powder.", createdAt: "2026-12-04" },
  ],
};
