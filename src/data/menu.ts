export type MenuCategory =
  | 'All'
  | 'Wood-Fired Pizza'
  | 'Artisanal Pasta'
  | 'Gourmet Burgers'
  | 'Specialty Coffee'
  | 'Desserts';

export interface MenuOption {
  label: string;
  extraPrice: number;
}

export interface MenuItem {
  id: string;
  name: string;
  arabicHint?: string;
  category: Exclude<MenuCategory, 'All'>;
  tag: string;
  badge?: string;
  discountBadge?: string;
  price: number;
  oldPrice?: number;
  calories: string;
  prepTime: string;
  featured?: boolean;
  mood: 'savory' | 'creamy' | 'caffeine' | 'sweet';
  description: string;
  ingredients: string[];
  image: string;
  optionsLabel?: string;
  options?: MenuOption[];
}

export const TORINO_INFO = {
  menuPdfUrl: 'https://online.fliphtml5.com/lelby/torino_menu_updated/',
  hours: '10:00 AM – 2:00 AM',
  hoursAr: 'يومياً من ١٠ ص لـ ٢ ص',
  phones: ['01090102121', '01515412912', '0503501681'],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Wood-Fired Pizza',
  'Artisanal Pasta',
  'Gourmet Burgers',
  'Specialty Coffee',
  'Desserts',
];

export const MARQUEE_ITEMS = [
  'TASTE, OR KEEP CRAVING',
  'WOOD-FIRED ITALIAN KITCHEN',
  'SPECIALTY ROASTED COFFEE',
  'TORINO RESTAURANT & CAFE',
  'FRESH ARTISANAL PASTA',
  'SIGNATURE DESSERTS',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'truffle-burrata-pizza',
    name: 'TRUFFLE BURRATA',
    arabicHint: 'بيتزا بوراتا بالترافل على الحطب',
    category: 'Wood-Fired Pizza',
    tag: 'WOOD-FIRED',
    badge: "CHEF'S PICK",
    price: 295,
    calories: '840 kcal',
    prepTime: '14 min',
    featured: true,
    mood: 'savory',
    description:
      '48-hour fermented Neapolitan sourdough blistered in our oak oven, crowned with creamy pugliese burrata, black truffle crema, wild mushrooms & aged parmesan.',
    ingredients: ['48h Sourdough', 'Fresh Burrata', 'Black Truffle Oil', 'Wild Mushrooms', 'Basil'],
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Choose Crust Size',
    options: [
      { label: '10" Classic Neapolitan', extraPrice: 0 },
      { label: '12" Sharing Artisan', extraPrice: 65 },
      { label: 'Stuffed Ricotta Rim', extraPrice: 50 },
    ],
  },
  {
    id: 'pistachio-tiramisu-latte',
    name: 'PISTACHIO TIRAMISU LATTE',
    arabicHint: 'لاتيه تيراميسو بالفستق المحمص',
    category: 'Specialty Coffee',
    tag: 'ROASTERY',
    discountBadge: 'MOST LOVED',
    price: 135,
    calories: '290 kcal',
    prepTime: '5 min',
    featured: true,
    mood: 'caffeine',
    description:
      'Double-shot Torino house espresso layered over velvety Sicilian pistachio cream, cold mascarpone cloud foam, cocoa dust & ladyfinger crumble.',
    ingredients: ['100% Arabica Espresso', 'Sicilian Pistachio Paste', 'Mascarpone Cloud', 'Raw Cocoa'],
    image:
      'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Serving Style',
    options: [
      { label: 'Iced Signature Glass', extraPrice: 0 },
      { label: 'Hot Ceramic Mug', extraPrice: 0 },
      { label: 'Oat Milk + Extra Shot', extraPrice: 35 },
    ],
  },
  {
    id: 'smoked-brisket-alfredo',
    name: 'SMOKED BRISKET FETTUCCINE',
    arabicHint: 'فيتوتشيني بريسكت مدخن بالصوص الكريمي',
    category: 'Artisanal Pasta',
    tag: 'PASTA BAR',
    discountBadge: '-15%',
    price: 275,
    oldPrice: 325,
    calories: '910 kcal',
    prepTime: '16 min',
    featured: true,
    mood: 'creamy',
    description:
      'Fresh bronze-die fettuccine tossed in velvety roasted-garlic parmigiano cream, topped with 12-hour hickory-smoked beef brisket & cracked black pepper.',
    ingredients: ['Fresh Fettuccine', '12h Smoked Brisket', '24-Month Parmigiano', 'Roasted Garlic Cream'],
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Add-Ons',
    options: [
      { label: 'Standard Portion', extraPrice: 0 },
      { label: 'Extra Smoked Brisket', extraPrice: 70 },
      { label: 'Sautéed Mushrooms', extraPrice: 35 },
    ],
  },
  {
    id: 'torino-wagyu-smash',
    name: 'TORINO TRUFFLE SMASH',
    arabicHint: 'برجر سماش دوبل بصوص التورينو المدخن',
    category: 'Gourmet Burgers',
    tag: 'GRILL HOUSE',
    badge: 'BEST SELLER',
    price: 245,
    calories: '880 kcal',
    prepTime: '12 min',
    featured: true,
    mood: 'savory',
    description:
      'Double crispy-edged prime beef patties smashed on cast iron, aged cheddar melt, caramelized balsamic onions & smoky Torino aioli in a toasted brioche bun.',
    ingredients: ['Double Prime Beef', 'Aged Cheddar', 'Balsamic Onions', 'Toasted Brioche', 'Spiced Fries'],
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Make It A Meal',
    options: [
      { label: 'With Seasoned Fries', extraPrice: 0 },
      { label: 'Truffle Parmesan Fries', extraPrice: 45 },
      { label: 'Triple Smash Upgrade', extraPrice: 75 },
    ],
  },
  {
    id: 'san-sebastian-espresso',
    name: 'MOLTEN SAN SEBASTIAN',
    arabicHint: 'سان سيباستيان تشيز كيك بصوص الشوكولاتة البلجيكي',
    category: 'Desserts',
    tag: 'PATISSERIE',
    discountBadge: 'VIRAL',
    price: 155,
    calories: '520 kcal',
    prepTime: '4 min',
    featured: true,
    mood: 'sweet',
    description:
      'Caramelized Basque cheesecake with a molten creamy heart, poured tableside with warm Belgian dark-chocolate hazelnut ganache.',
    ingredients: ['Creamy Basque Cheese', 'Belgian Dark Chocolate', 'Roasted Hazelnut Praline', 'Madagascar Vanilla'],
    image:
      'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Pour Topping',
    options: [
      { label: 'Warm Belgian Chocolate', extraPrice: 0 },
      { label: 'Sicilian Pistachio Sauce', extraPrice: 25 },
      { label: 'Salted Espresso Caramel', extraPrice: 20 },
    ],
  },
  {
    id: 'diavola-hot-honey',
    name: 'HOT HONEY PEPPERONI',
    arabicHint: 'بيتزا ببروني بالعسل الحار والريحان',
    category: 'Wood-Fired Pizza',
    tag: 'WOOD-FIRED',
    discountBadge: '-12%',
    price: 255,
    oldPrice: 290,
    calories: '860 kcal',
    prepTime: '13 min',
    featured: true,
    mood: 'savory',
    description:
      'San Marzano tomato base, fior di latte mozzarella, crispy cup-and-char beef pepperoni drizzled with wildflower chili-infused honey.',
    ingredients: ['San Marzano Tomato', 'Fior di Latte', 'Crispy Pepperoni', 'Chili Wildflower Honey'],
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=85',
    optionsLabel: 'Choose Crust Size',
    options: [
      { label: '10" Classic Neapolitan', extraPrice: 0 },
      { label: '12" Sharing Artisan', extraPrice: 60 },
    ],
  },
  {
    id: 'pesto-burrata-rigatoni',
    name: 'PISTACHIO PESTO RIGATONI',
    arabicHint: 'ريجاتوني بيستو الريحان والبوراتا',
    category: 'Artisanal Pasta',
    tag: 'PASTA BAR',
    price: 240,
    calories: '780 kcal',
    prepTime: '14 min',
    mood: 'creamy',
    description:
      'Al-dente rigatoni coated in Genovese sweet-basil & pistachio pesto, slow-roasted cherry tomatoes, crowned with cool creamy stracciatella.',
    ingredients: ['Rigatoni', 'Sweet Basil Pesto', 'Stracciatella', 'Confit Cherry Tomatoes'],
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'spanish-saffron-cortado',
    name: 'SALTED CARAMEL SPANISH LATTE',
    arabicHint: 'سبانش لاتيه كراميل مملح',
    category: 'Specialty Coffee',
    tag: 'ROASTERY',
    price: 115,
    calories: '240 kcal',
    prepTime: '4 min',
    mood: 'caffeine',
    description:
      'Silky condensed milk infused with sea-salt caramel and shaken over ice with Torino medium-dark Brazilian & Ethiopian espresso.',
    ingredients: ['Double Espresso', 'Condensed Milk', 'Sea-Salt Caramel', 'Micro-Foam'],
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'classic-italian-tiramisu',
    name: 'ESPRESSO SOAKED TIRAMISU',
    arabicHint: 'تيراميسو إيطالي أصلي بالإسبريسو',
    category: 'Desserts',
    tag: 'PATISSERIE',
    badge: 'SIGNATURE',
    price: 145,
    calories: '460 kcal',
    prepTime: '3 min',
    mood: 'sweet',
    description:
      'Artisanal savoiardi soaked in freshly pulled Torino espresso, layered with whipped mascarpone zabaglione and Valrhona cocoa powder.',
    ingredients: ['Savoiardi Biscuits', 'House Espresso', 'Mascarpone Cream', 'Valrhona Cocoa'],
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1000&q=85',
  },
];

export const MOOD_PAIRINGS = [
  {
    id: 'savory' as const,
    label: 'Wood-Fired & Smoky',
    emoji: '🔥',
    subtitle: 'Bold blistered crusts & cast-iron sear',
    recommendedId: 'truffle-burrata-pizza',
  },
  {
    id: 'creamy' as const,
    label: 'Rich & Comforting',
    emoji: '🍝',
    subtitle: 'Velvety sauces & slow-cooked depth',
    recommendedId: 'smoked-brisket-alfredo',
  },
  {
    id: 'caffeine' as const,
    label: 'Caffeine & Cloud Foam',
    emoji: '☕',
    subtitle: 'Specialty Arabica pulls & signature cold brews',
    recommendedId: 'pistachio-tiramisu-latte',
  },
  {
    id: 'sweet' as const,
    label: 'Molten & Sweet',
    emoji: '🍫',
    subtitle: 'Tableside chocolate pours & Italian classics',
    recommendedId: 'san-sebastian-espresso',
  },
];
