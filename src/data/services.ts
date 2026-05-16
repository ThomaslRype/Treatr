export interface ServiceOption {
  id: string
  label: string
  description: string
  price: number
}

export interface DishItem {
  id: string
  name: string
  description: string
  price: number
  category: string
}

export interface ServiceData {
  id: string
  name: string
  icon: string
  heroImage: string
  tagline: string
  description: string
  tags: string[]
  dishes?: DishItem[]       // browsable items (food, snacks, alcohol)
  schedulable?: boolean     // show time picker
  options: ServiceOption[]
  rating: number
  reviewCount: number
  deliveryTime: string
  accentColor: string
}

export interface Category {
  id: string
  label: string
  services: ServiceData[]
}

export const SERVICES: Record<string, ServiceData> = {
  massage: {
    id: 'massage', icon: 'hand', name: 'Massage', accentColor: '#c4874a',
    heroImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&q=90',
    tagline: 'World-class therapists at your door',
    description: 'Bespoke massage by certified therapists, delivered to your villa. Premium oils, curated music, complete discretion.',
    tags: ['In-villa', 'Certified', 'Premium oils'],
    rating: 4.9, reviewCount: 218, deliveryTime: '30 min',
    options: [
      { id: '60',  label: '60 min',  description: 'Classic full body',  price: 39  },
      { id: '90',  label: '90 min',  description: 'Deep tissue',        price: 59  },
      { id: '120', label: '120 min', description: 'Signature luxury',   price: 89  },
    ],
  },
  beauty: {
    id: 'beauty', icon: 'scissors', name: 'Beauty', accentColor: '#b06090',
    heroImage: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1400&q=90',
    tagline: 'Professional beauty, wherever you are',
    description: 'Elite beauty professionals at your door with professional-grade tools and luxury products.',
    tags: ['In-villa', 'Professional', 'Luxury products'],
    rating: 4.8, reviewCount: 143, deliveryTime: '45 min',
    options: [
      { id: 'manicure', label: 'Manicure',      description: 'Gel or classic polish', price: 45  },
      { id: 'styling',  label: 'Hair Styling',  description: 'Blowout & style',       price: 89  },
      { id: 'full',     label: 'Full Glam',     description: 'Hair + makeup',         price: 195 },
    ],
  },
  privateChef: {
    id: 'privateChef', icon: 'chef-hat', name: 'Private Chef', accentColor: '#c4874a',
    heroImage: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1400&q=90',
    tagline: 'Michelin-level dining in your home',
    description: 'World-class chefs crafting bespoke menus from the finest seasonal ingredients, served in your residence.',
    tags: ['In-villa', 'Michelin-trained', 'Custom menu'],
    rating: 5.0, reviewCount: 89, deliveryTime: '2 hrs notice',
    options: [
      { id: 'dinner2',  label: 'Dinner for 2',  description: '4-course tasting menu',        price: 399  },
      { id: 'dinner6',  label: 'Dinner for 6',  description: '5-course with wine pairing',   price: 899  },
      { id: 'banquet',  label: 'Banquet',        description: 'Up to 20 guests',              price: 2400 },
    ],
  },
  alcohol: {
    id: 'alcohol', icon: 'wine', name: 'Alcohol', accentColor: '#8060b0',
    heroImage: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=1400&q=90',
    tagline: 'Curated bottles delivered in minutes',
    description: "Premium wines, rare champagnes and aged spirits from the world's finest producers — delivered to your door.",
    tags: ['Fast delivery', 'Curated', 'Temperature-controlled'],
    rating: 4.7, reviewCount: 312, deliveryTime: '20 min',
    schedulable: true,
    options: [
      { id: 'wine',     label: 'Fine Wine',       description: 'Sommelier selection',  price: 95  },
      { id: 'champagne',label: 'Champagne',        description: 'Dom Pérignon & above', price: 280 },
      { id: 'spirits',  label: 'Premium Spirits',  description: 'Aged single malts',    price: 190 },
    ],
    dishes: [
      { id: 'moet',       name: 'Moët & Chandon Impérial', description: 'Brut NV, 75cl',               price: 65,  category: 'Champagne' },
      { id: 'dom',        name: 'Dom Pérignon 2015',       description: 'Vintage, 75cl',               price: 280, category: 'Champagne' },
      { id: 'krug',       name: 'Krug Grande Cuvée',       description: 'Multi-vintage, 75cl',         price: 220, category: 'Champagne' },
      { id: 'malbec',     name: 'Achaval Ferrer Malbec',   description: 'Mendoza 2019, 75cl',          price: 75,  category: 'Wine' },
      { id: 'burgundy',   name: 'Gevrey-Chambertin',       description: 'Louis Jadot 2018, 75cl',      price: 145, category: 'Wine' },
      { id: 'sancerre',   name: 'Sancerre Blanc',          description: 'Henri Bourgeois 2022, 75cl',  price: 68,  category: 'Wine' },
      { id: 'macallan',   name: 'The Macallan 18yr',       description: 'Sherry Oak, 70cl',            price: 220, category: 'Spirits' },
      { id: 'clase_azul', name: 'Clase Azul Reposado',     description: 'Tequila, 70cl',               price: 165, category: 'Spirits' },
      { id: 'hennessy',   name: 'Hennessy XO',             description: 'Cognac, 70cl',                price: 195, category: 'Spirits' },
    ],
  },
  snacks: {
    id: 'snacks', icon: 'package', name: 'Snacks', accentColor: '#c4874a',
    heroImage: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1400&q=90',
    tagline: 'Luxury bites, delivered instantly',
    description: 'Artisan charcuterie, truffle crisps, premium sushi — the finest selection assembled and delivered in minutes.',
    tags: ['Fast delivery', 'Artisan', 'Fresh daily'],
    rating: 4.6, reviewCount: 445, deliveryTime: '15 min',
    schedulable: true,
    options: [
      { id: 'nibbles',     label: 'Nibbles Box',      description: 'Crisps & dips',          price: 4   },
      { id: 'charcuterie', label: 'Charcuterie Board', description: 'Ibérico & aged cheeses', price: 65  },
      { id: 'sushi',       label: 'Sushi Platter',     description: '24-piece premium',       price: 120 },
    ],
    dishes: [
      { id: 'truffle_crisps', name: 'Truffle Crisps',       description: 'Black truffle, sea salt',          price: 12, category: 'Bites' },
      { id: 'olives',         name: 'Marinated Olives',      description: 'Herbs de Provence, orange zest',   price: 9,  category: 'Bites' },
      { id: 'nuts',           name: 'Spiced Mixed Nuts',     description: 'Rosemary, honey, smoked paprika',  price: 8,  category: 'Bites' },
      { id: 'iberico',        name: 'Ibérico Ham',           description: '36-month Bellota, sliced to order', price: 38, category: 'Charcuterie' },
      { id: 'cheese_board',   name: 'Cheese Board',          description: '5 artisan cheeses, honeycomb',     price: 42, category: 'Charcuterie' },
      { id: 'sashimi',        name: 'Sashimi Selection',     description: 'Tuna, salmon, yellowtail',         price: 65, category: 'Sushi' },
      { id: 'maki',           name: 'Maki & Temaki Box',     description: '20-piece assorted premium rolls',  price: 55, category: 'Sushi' },
    ],
  },
  food: {
    id: 'food', icon: 'utensils', name: 'Food', accentColor: '#c4874a',
    heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=90',
    tagline: 'Restaurant-quality meals at home',
    description: 'Curated dishes from the finest local restaurants — plated beautifully and delivered with full table service.',
    tags: ['Restaurant-quality', 'Full service', 'Custom request'],
    rating: 4.8, reviewCount: 267, deliveryTime: '40 min',
    schedulable: true,
    options: [
      { id: 'single',  label: 'Single Meal',    description: "Chef's daily selection",  price: 45  },
      { id: 'couples', label: "Couple's Dinner", description: '3-course for two',        price: 120 },
      { id: 'family',  label: 'Family Spread',   description: 'Feast for up to 6',       price: 290 },
    ],
    dishes: [
      { id: 'burrata',   name: 'Burrata & Heirloom Tomato', description: 'Basil oil, Maldon salt',           price: 28, category: 'Starters' },
      { id: 'tuna',      name: 'Tuna Tartare',              description: 'Avocado, sesame, yuzu soy',        price: 34, category: 'Starters' },
      { id: 'gazpacho',  name: 'Andalusian Gazpacho',       description: 'Heirloom tomato, crispy jamón',    price: 22, category: 'Starters' },
      { id: 'seabass',   name: 'Grilled Seabass',           description: 'Lemon butter, seasonal vegetables', price: 52, category: 'Mains' },
      { id: 'wagyu',     name: 'Wagyu Tenderloin',          description: '200g A5, truffle jus, pomme purée', price: 95, category: 'Mains' },
      { id: 'risotto',   name: 'Black Truffle Risotto',     description: 'Carnaroli, aged parmesan',         price: 48, category: 'Mains' },
      { id: 'lobster',   name: 'Grilled Lobster',           description: 'Thermidor butter, tarragon',       price: 120, category: 'Mains' },
      { id: 'tiramisu',  name: 'Tiramisu',                  description: 'Mascarpone, Savoiardi, espresso',  price: 18, category: 'Desserts' },
      { id: 'sorbet',    name: 'Mango & Passionfruit Sorbet', description: 'Fresh, house-made daily',        price: 14, category: 'Desserts' },
      { id: 'fondant',   name: 'Warm Chocolate Fondant',    description: 'Valrhona 70%, vanilla ice cream',  price: 20, category: 'Desserts' },
    ],
  },
  taxi: {
    id: 'taxi', icon: 'car', name: 'Taxi', accentColor: '#c4a030',
    heroImage: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1400&q=90',
    tagline: 'On-demand rides, instantly',
    description: 'Premium taxi service around the clock. Late-model vehicles, immaculately maintained, with vetted professional drivers.',
    tags: ['24/7', 'Vetted drivers', 'Instant booking'],
    rating: 4.7, reviewCount: 831, deliveryTime: '5 min',
    options: [
      { id: 'standard', label: 'Standard', description: 'Premium sedan',      price: 25 },
      { id: 'xl',       label: 'XL',       description: 'SUV for up to 6',    price: 45 },
      { id: 'vip',      label: 'VIP',      description: 'Mercedes S-Class',   price: 95 },
    ],
  },
  chauffeur: {
    id: 'chauffeur', icon: 'navigation', name: 'Chauffeur', accentColor: '#506080',
    heroImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1400&q=90',
    tagline: 'Discreet, luxurious, always on time',
    description: 'White-glove service in Rolls-Royce, Bentley, or Maybach. Uniformed drivers, chilled water, complete privacy.',
    tags: ['White-glove', 'Luxury fleet', 'Discrete'],
    rating: 5.0, reviewCount: 156, deliveryTime: '15 min',
    options: [
      { id: 'halfday', label: 'Half Day',         description: '4 hours at your disposal', price: 450 },
      { id: 'fullday', label: 'Full Day',          description: '8 hours, anywhere',        price: 850 },
      { id: 'airport', label: 'Airport Transfer',  description: 'Door to terminal',         price: 180 },
    ],
  },
  golf: {
    id: 'golf', icon: 'flag', name: 'Golf', accentColor: '#508040',
    heroImage: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=1400&q=90',
    tagline: 'Play where the legends play',
    description: 'Exclusive tee-times at Valderrama and the finest private courses on the Costa del Sol. Equipment and caddy included.',
    tags: ['Private courses', 'Equipment hire', 'Pro caddy'],
    rating: 4.9, reviewCount: 74, deliveryTime: 'Next morning',
    options: [
      { id: '9holes',  label: '9 Holes',    description: 'Morning round',           price: 185 },
      { id: '18holes', label: '18 Holes',   description: 'Championship + caddy',    price: 350 },
      { id: 'lesson',  label: 'Pro Lesson', description: '90 min with touring pro', price: 200 },
    ],
  },
  yacht: {
    id: 'yacht', icon: 'anchor', name: 'Yacht', accentColor: '#3080b0',
    heroImage: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1400&q=90',
    tagline: 'Set sail from Puerto Banús today',
    description: 'The finest yachts on the Mediterranean — fully crewed, provisioned, and ready for your arrival.',
    tags: ['Fully crewed', 'Provisioned', 'Mediterranean'],
    rating: 4.9, reviewCount: 62, deliveryTime: '2 hrs notice',
    options: [
      { id: 'half',   label: 'Half Day',       description: '4 hrs · up to 8 guests',  price: 950  },
      { id: 'full',   label: 'Full Day',        description: '8 hrs · up to 12 guests', price: 1800 },
      { id: 'sunset', label: 'Sunset Charter',  description: '3 hrs · champagne',       price: 680  },
    ],
  },
}

export const CATEGORIES: Category[] = [
  {
    id: 'wellness',
    label: 'Wellness',
    services: [SERVICES.massage, SERVICES.beauty],
  },
  {
    id: 'food',
    label: 'Food & Beverages',
    services: [SERVICES.privateChef, SERVICES.alcohol, SERVICES.snacks, SERVICES.food],
  },
  {
    id: 'transport',
    label: 'Transport',
    services: [SERVICES.taxi, SERVICES.chauffeur],
  },
  {
    id: 'activities',
    label: 'Activities',
    services: [SERVICES.golf, SERVICES.yacht],
  },
]
