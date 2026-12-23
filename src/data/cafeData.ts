export type MenuCategoryId =
  | 'all'
  | 'shakes'
  | 'pizza'
  | 'burger'
  | 'sandwich'
  | 'maggi'
  | 'chinese'
  | 'manchurian';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Exclude<MenuCategoryId, 'all'>;
  note?: string;
  highlight?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const CAFE_INFO = {
  name: 'Moon Light Cafe',
  shortName: 'MLC Cafe',
  tagline: 'Eat · Drink · Be Happy',
  hoursDisplay: '8:00 AM – 8:00 PM',
  hoursDays: 'Open Daily · Monday to Sunday',
  openHourIST: 8,
  closeHourIST: 20,
  cityShort: 'Jiwaji Ganj, Morena',
  address:
    'Sitaram Dharmshala Road, Near Heart Beat, Jiwaji Ganj, Morena, Madhya Pradesh – 476001, India',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sitaram+Dharmshala+Road+Near+Heart+Beat+Jiwaji+Ganj+Morena+Madhya+Pradesh+476001',
  phoneRaw: '6263249673',
  phoneDisplay: '+91 62632 49673',
  phoneHref: 'tel:+916263249673',
  whatsappHref:
    'https://wa.me/916263249673?text=Hello%20Moon%20Light%20Cafe%2C%20I%20would%20like%20to%20know%20more%20about%20visiting%20you.',
  menuCardImage: '/assets/aistudio/IMG_20261222_185724_481_4af4c6f0.jpg',
};

export interface LiveCafeStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export function getLiveCafeStatus(): LiveCafeStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = hour * 60 + minute;

    const openMinutes = CAFE_INFO.openHourIST * 60;
    const closeMinutes = CAFE_INFO.closeHourIST * 60;

    if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
      const remaining = closeMinutes - totalMinutes;
      const hrs = Math.floor(remaining / 60);
      const mins = remaining % 60;
      const detail =
        remaining <= 90
          ? `Closes in ${hrs > 0 ? `${hrs}h ` : ''}${mins}m`
          : 'Until 8:00 PM today';
      return { isOpen: true, label: 'Open now', detail };
    }

    if (totalMinutes < openMinutes) {
      return { isOpen: false, label: 'Closed now', detail: 'Opens today at 8:00 AM' };
    }
    return { isOpen: false, label: 'Closed now', detail: 'Opens tomorrow at 8:00 AM' };
  } catch {
    return { isOpen: true, label: 'Open daily', detail: CAFE_INFO.hoursDisplay };
  }
}

export const CAFE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'booth-corner',
    src: '/assets/aistudio/IMG_20261222_185708_392_a5710356.jpg',
    alt: 'Cozy velvet booth seating beneath the crystal chandelier, fairy lights, and starry moonlit wooden wall at Moon Light Cafe',
    title: 'Starry Booth Lounge',
    caption: 'Velvet booths framed by fairy lights and our signature glowing moon wall.',
  },
  {
    id: 'chandelier',
    src: '/assets/aistudio/IMG_20261222_185705_845_0f072a82.jpg',
    alt: 'Warm golden crystal chandelier glowing against the dark ribbed wood ceiling at Moon Light Cafe',
    title: 'Golden Chandelier',
    caption: 'Warm crystal illumination set against a dark slatted wood ceiling.',
  },
  {
    id: 'pendants',
    src: '/assets/aistudio/IMG_20261222_185702_238_3bf546ea.jpg',
    alt: 'Botanical cutout pendant lamps beside the illuminated lunar wall mirror at Moon Light Cafe',
    title: 'Lunar Corner & Lamps',
    caption: 'Patterned copper-lined pendant shades paired with a backlit moon mirror.',
  },
  {
    id: 'full-hall',
    src: '/assets/aistudio/IMG_20261222_185727_809_b68955c1.jpg',
    alt: 'Full interior view of Moon Light Cafe showing cove ceiling lights, crystal chandelier, starry wall, hanging pendants, and lounge seating',
    title: 'The Main Hall',
    caption: 'Spacious warm-lit dining hall designed for relaxed conversations and group hangouts.',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All Items' },
  { id: 'shakes', label: 'Coffee & Shakes', subtitle: 'Chilled sips crafted thick and creamy' },
  { id: 'pizza', label: 'Pizza', subtitle: 'Warm oven-baked crusts with generous cheese' },
  { id: 'burger', label: 'Burger', subtitle: 'Crisp patties, fresh crunch, and toasted buns' },
  { id: 'sandwich', label: 'Sandwich', subtitle: 'Grilled golden sandwiches made to order' },
  { id: 'maggi', label: 'Maggi', subtitle: 'Comfort bowls served steaming hot' },
  { id: 'chinese', label: 'Chinese & Pasta', subtitle: 'Wok-tossed noodles, potatoes, and sauces' },
  { id: 'manchurian', label: 'Manchurian & Others', subtitle: 'Savory Indo-Chinese classics' },
];

export const MENU_ITEMS: MenuItem[] = [
  // Maggi Menu
  {
    id: 'maggi-plain',
    name: 'Plain Maggi',
    price: 50,
    category: 'maggi',
    note: 'Classic masala noodles, hot and comforting',
  },
  {
    id: 'maggi-veg',
    name: 'Veg Maggi',
    price: 80,
    category: 'maggi',
    note: 'Loaded with garden vegetables and spices',
  },
  {
    id: 'maggi-paneer-corn',
    name: 'Paneer Sweet Corn Maggi',
    price: 100,
    category: 'maggi',
    note: 'Soft paneer cubes and sweet golden corn',
    highlight: 'Popular',
    featured: true,
  },

  // Sandwich
  {
    id: 'sandwich-veg',
    name: 'Veg Sandwich',
    price: 50,
    category: 'sandwich',
    note: 'Crisp seasonal veggies with house spread',
  },
  {
    id: 'sandwich-veg-cheese',
    name: 'Veg Cheese Sandwich',
    price: 80,
    category: 'sandwich',
    note: 'Grilled filling layered with melted cheese',
  },
  {
    id: 'sandwich-tandoori',
    name: 'Tandoori Sandwich',
    price: 90,
    category: 'sandwich',
    note: 'Smoky tandoori dressing pressed golden brown',
  },
  {
    id: 'sandwich-best-paneer',
    name: 'Best Paneer Sandwich',
    price: 120,
    category: 'sandwich',
    note: 'Rich spiced paneer filling toasted crisp',
    highlight: 'House Favorite',
    featured: true,
  },

  // Burger
  {
    id: 'burger-cheese',
    name: 'Cheese Burger',
    price: 50,
    category: 'burger',
    note: 'Classic patty topped with a warm cheese slice',
  },
  {
    id: 'burger-aloo-tikki',
    name: 'Aloo Tikki Burger',
    price: 70,
    category: 'burger',
    note: 'Spiced golden potato patty with tangy sauce',
  },
  {
    id: 'burger-extra-cheese',
    name: 'Extra Cheese Burger',
    price: 90,
    category: 'burger',
    note: 'Double indulgence with extra melted cheese',
  },
  {
    id: 'burger-paneer',
    name: 'Paneer Burger',
    price: 100,
    category: 'burger',
    note: 'Crispy paneer slab with creamy dressing',
  },
  {
    id: 'burger-tandoori-paneer',
    name: 'Tandoori Paneer Burger',
    price: 120,
    category: 'burger',
    note: 'Flame-inspired tandoori glaze over paneer',
    highlight: 'Popular',
    featured: true,
  },

  // Pizza
  {
    id: 'pizza-cheese',
    name: 'Cheese Pizza',
    price: 80,
    category: 'pizza',
    note: 'Golden crust smothered in melted cheese',
  },
  {
    id: 'pizza-tandoori-cheese',
    name: 'Tandoori Cheese Best Pizza',
    price: 90,
    category: 'pizza',
    note: 'Tangy tandoori sauce with baked cheese finish',
  },
  {
    id: 'pizza-onion-capsicum',
    name: 'Onion Capsicum Pizza',
    price: 100,
    category: 'pizza',
    note: 'Sweet onions and crisp green bell peppers',
  },
  {
    id: 'pizza-sweet-corn',
    name: 'Sweet Corn Pizza',
    price: 110,
    category: 'pizza',
    note: 'Juicy sweet corn kernels over warm cheese',
  },
  {
    id: 'pizza-extra-cheese',
    name: 'Extra Cheese Pizza',
    price: 120,
    category: 'pizza',
    note: 'Generous extra layer of gooey mozzarella blend',
  },
  {
    id: 'pizza-paneer-sweet-corn',
    name: 'Paneer Sweet Corn Pizza',
    price: 150,
    category: 'pizza',
    note: 'Spiced cottage cheese paired with sweet corn',
  },
  {
    id: 'pizza-mlc-special',
    name: 'MLC Best Cafe Pizza',
    price: 180,
    category: 'pizza',
    note: 'Our signature loaded pizza crafted in-house',
    highlight: 'Signature',
    featured: true,
  },

  // Chinese & Pasta
  {
    id: 'chinese-veg-chowmein',
    name: 'Veg Chowmein',
    price: 80,
    category: 'chinese',
    note: 'Stir-fried noodles with crunchy vegetables',
  },
  {
    id: 'chinese-hakka-noodles',
    name: 'Hakka Noodles',
    price: 120,
    category: 'chinese',
    note: 'Classic wok-tossed savory Hakka style',
  },
  {
    id: 'chinese-singapuri-noodles',
    name: 'Singapuri Noodles',
    price: 140,
    category: 'chinese',
    note: 'Aromatic spiced noodles with vibrant veggies',
  },
  {
    id: 'chinese-chilli-potato',
    name: 'Chilli Potato',
    price: 150,
    category: 'chinese',
    note: 'Crisp potato fingers tossed in tangy chilli glaze',
  },
  {
    id: 'chinese-honey-chilli-potato',
    name: 'Honey Chilli Potato',
    price: 170,
    category: 'chinese',
    note: 'Sweet-spicy glossy crunch topped with sesame',
    highlight: 'House Favorite',
    featured: true,
  },
  {
    id: 'chinese-white-sauce-pasta',
    name: 'White Sauce Pasta',
    price: 60,
    category: 'chinese',
    note: 'Creamy herb-infused white sauce pasta',
  },
  {
    id: 'chinese-red-sauce-pasta',
    name: 'Red Sauce Pasta',
    price: 50,
    category: 'chinese',
    note: 'Zesty tomato basil sauce with tender pasta',
  },

  // Manchurian & Others
  {
    id: 'manchurian-gravy',
    name: 'Manchurian Gravy',
    price: 80,
    category: 'manchurian',
    note: 'Veg dumplings simmered in rich soy-garlic gravy',
  },
  {
    id: 'manchurian-dry',
    name: 'Manchurian Dry',
    price: 100,
    category: 'manchurian',
    note: 'Crisp veg balls glazed with ginger, garlic, and chili',
  },
  {
    id: 'manchurian-capsico',
    name: 'Capsico',
    price: 120,
    category: 'manchurian',
    note: 'House-style capsicum special tossed to order',
  },

  // Cold Coffee & Shakes
  {
    id: 'shake-sheikh-cold-coffee',
    name: 'Sheikh Cold Coffee',
    price: 80,
    category: 'shakes',
    note: 'Thick chilled cafe cold coffee topped smooth',
    highlight: 'Best Seller',
    featured: true,
  },
  {
    id: 'shake-pineapple',
    name: 'Pineapple Shake',
    price: 100,
    category: 'shakes',
    note: 'Bright tropical pineapple blended creamy cold',
  },
  {
    id: 'shake-strawberry',
    name: 'Strawberry Shake',
    price: 120,
    category: 'shakes',
    note: 'Sweet berry shake served frosty and smooth',
  },
  {
    id: 'shake-butterscotch',
    name: 'Butterscotch Shake',
    price: 130,
    category: 'shakes',
    note: 'Rich caramelized butterscotch crunch blend',
  },
  {
    id: 'shake-chocolate',
    name: 'Chocolate Shake',
    price: 150,
    category: 'shakes',
    note: 'Deep cocoa richness whipped thick',
  },
  {
    id: 'shake-kitkat',
    name: 'Kit Kat Shake',
    price: 160,
    category: 'shakes',
    note: 'Crispy chocolate wafer blended thick and frothy',
    highlight: 'Popular',
  },
  {
    id: 'shake-oreo',
    name: 'Oreo Shake',
    price: 170,
    category: 'shakes',
    note: 'Cookies-and-cream shake loaded with Oreo crunch',
    highlight: 'Signature',
    featured: true,
  },
];

export const SIGNATURE_ITEMS = MENU_ITEMS.filter((item) => item.featured);
