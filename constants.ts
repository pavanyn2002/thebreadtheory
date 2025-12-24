
import { MenuItem, HeroSlide } from './types';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: "Signature Toasts & Melts",
    subtitle: "Where artisan bread meets bold flavors",
    targetCategory: "savory-toast",
    image: "/images/hero/hero-toast.jpg"
  },
  {
    id: 2,
    title: "Wraps & Pizza Toasties",
    subtitle: "Folded perfection and cheesy delights",
    targetCategory: "rolls-wraps",
    image: "/images/hero/hero-wrap.jpg"
  },
  {
    id: 3,
    title: "Desserts & Fresh Drinks",
    subtitle: "Sweet indulgences and revitalizing sips",
    targetCategory: "sweet-toast",
    image: "/images/hero/hero-dessert.jpg"
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // --- SAVORY TOASTS ---
  {
    id: 't1',
    name: 'Bombay Bite',
    description: 'Mumbai\'s iconic aloo masala with tangy chutney — street food nostalgia elevated.',
    price: '79/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/bombay-bite.jpg'
  },
  {
    id: 't2',
    name: 'Chilli Cheese Crunch',
    description: 'Fiery green chilies meet cool melted cheese — bold flavors for brave hearts.',
    price: '79/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/chilli-cheese.jpg'
  },
  {
    id: 't3',
    name: 'Classic Crunch',
    description: 'The evergreen veggie sandwich—fresh, crisp veggies layered between toasted milk bread.',
    price: '79/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/classic-crunch.jpg'
  },
  {
    id: 't4',
    name: 'Mushroom Medley',
    description: 'Earthy mushrooms and corn cooked in a rich, savory sauce for ultimate umami comfort.',
    price: '89/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/mushroom-medley.jpg'
  },
  {
    id: 't5',
    name: 'Spinach Supreme',
    description: 'Creamy spinach and sweet corn power blend, grilled golden — your daily dose of green goodness.',
    price: '89/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/spinach-supreme.jpg'
  },
  {
    id: 't6',
    name: 'Coleslaw Sandwich',
    description: 'Crunchy cabbage and carrot slaw tossed in creamy dressing, layered with fresh vegetables.',
    price: '109/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/coleslaw.jpg'
  },
  {
    id: 't7',
    name: 'Chilly Mushroom Melt',
    description: 'Tender mushrooms stir fried in a sweet and spicy sauce, an Indo-Chinese favourite.',
    price: '129/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/chilly-mushroom.jpg'
  },
  {
    id: 't8',
    name: 'Pan fried potato toast',
    description: 'Crispy pan-fried potatoes seasoned with herbs and spices, layered with tangy chutney spread.',
    price: '129/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/potato-toast.jpg'
  },
  {
    id: 't9',
    name: 'Teriyaki Paneer toast',
    description: 'Grilled paneer cubes glazed in savory teriyaki sauce, topped with crunchy veggies.',
    price: '129/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/teriyaki-paneer.jpg'
  },
  {
    id: 't10',
    name: 'Hummus Garden Toast',
    description: 'Creamy hummus base loaded with fresh cucumbers, tomatoes, bell peppers, and mixed greens.',
    price: '129/-',
    category: 'savory-toast',
    image: '/images/menu/savory-toast/hummus-garden.jpg'
  },

  // --- SWEET TOASTS ---
  {
    id: 'ts1',
    name: 'Classic Chocolate Toast',
    description: 'A wild combo of creamy peanut butter, ripe banana slices, and a dash of chocolate.',
    price: '89/-',
    category: 'sweet-toast',
    image: '/images/menu/sweet-toast/chocolate-toast.jpg'
  },
  {
    id: 'ts2',
    name: 'Nutty Monkey',
    description: 'Peanut butter, banana, chocolate layered to bring out the cheeky monkey in you.',
    price: '89/-',
    category: 'sweet-toast',
    image: '/images/menu/sweet-toast/nutty-monkey.jpg'
  },
  {
    id: 'ts3',
    name: 'Jasuke Corn Toast',
    description: 'Jagung Susu Keju Toast meaning Corn, milk and cheese. A perfect blend.',
    price: '89/-',
    category: 'sweet-toast',
    image: '/images/menu/sweet-toast/corn-cheese.jpg'
  },
  {
    id: 'ts4',
    name: 'Classic Ice Cream sandwich',
    description: 'A scoop of creamy ice cream tucked between warm, butter-toasted bread.',
    price: '99/-',
    category: 'sweet-toast',
    image: '/images/menu/sweet-toast/ice-cream-sandwich.jpg'
  },

  // --- JUMBO ---
  {
    id: 'w1',
    name: 'The Triple tower Jumbo',
    description: 'Mumbai se Bangalore tak — India ka sabse loaded sandwich! Triple size, triple taste.',
    price: '149/-',
    category: 'jumbo',
    image: '/images/menu/jumbo/triple-tower.jpg'
  },

  // --- ROLLS & WRAPS ---
  {
    id: 'w2',
    name: 'Aloo Tikki Roll',
    description: 'Crispy potato patty, tamarind chutney, mint sauce, onions.',
    price: '129/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/loo-tikki-roll.jpg'
  },
  {
    id: 'w3',
    name: 'Chilli potato wrap',
    description: 'Crispy fried potato strips tossed in spicy chilli sauce, wrapped with fresh veggies.',
    price: '129/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/chilli-potato-wrap.jpg'
  },
  {
    id: 'w4',
    name: 'Paneer Kathi Roll',
    description: 'Marinated paneer chunks with onions, peppers, and tangy sauces in a flaky paratha.',
    price: '139/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/paneer-kathi-roll.jpg'
  },
  {
    id: 'w5',
    name: 'Hara Bara kabab roll',
    description: 'Spinach and green pea patties with aromatic spices, rolled with mint chutney.',
    price: '139/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/hara-bara-roll.jpg'
  },
  {
    id: 'w6',
    name: 'Chilli Mushroom Wrap',
    description: 'Indo-Chinese chilli mushroom, lettuce, spring onions, spicy mayo.',
    price: '139/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/chilli-mushroom-wrap.jpg'
  },
  {
    id: 'w7',
    name: 'Falafel Hummus Wrap',
    description: 'Crispy falafel (4 pieces), fresh hummus, lettuce, cucumber, tahini.',
    price: '139/-',
    category: 'rolls-wraps',
    image: '/images/menu/wraps/falafel-wrap.jpg'
  },

  // --- TOASTIES ---
  {
    id: 'pt1',
    name: 'Masala Scrambled Egg Wrap',
    description: 'Scrambled eggs with Indian spices, cheese, green chilies. (Served as Wrap/Toastie)',
    price: '129/-',
    category: 'toasties',
    image: '/images/menu/toasties/egg-wrap.jpg'
  },
  {
    id: 'pt2',
    name: 'Garlic Cheese Melt Toastie',
    description: 'Triple cheese blend, roasted garlic butter, herbs; Indulgent, aromatic.',
    price: '109/-',
    category: 'toasties',
    image: '/images/menu/toasties/garlic-cheese.jpg'
  },
  {
    id: 'pt3',
    name: 'Classic Margherita Toastie',
    description: 'Mozzarella, fresh tomatoes, basil, oregano; Pizza-style sandwich.',
    price: '119/-',
    category: 'toasties',
    image: '/images/menu/toasties/margherita.jpg'
  },
  {
    id: 'pt4',
    name: 'Farmhouse Supreme Toastie',
    description: 'Mushrooms, bell peppers, corn, olives, cheese; Loaded veggie, hearty.',
    price: '119/-',
    category: 'toasties',
    image: '/images/menu/toasties/farmhouse.jpg'
  },
  {
    id: 'pt5',
    name: 'Peri-Peri Paneer Toastie',
    description: 'Spicy peri-peri paneer, cheese, bell peppers, onions; Heat lovers\' choice.',
    price: '139/-',
    category: 'toasties',
    image: '/images/menu/toasties/peri-peri-paneer.jpg'
  },
  {
    id: 'pt6',
    name: 'Corn Mushroom Cheese Melt',
    description: 'Sweet corn, sautéed mushrooms, cheese blend; Comfort food, crowd-pleaser.',
    price: '139/-',
    category: 'toasties',
    image: '/images/menu/toasties/corn-mushroom.jpg'
  },

  // --- KOREAN BUNS ---
  {
    id: 'd1',
    name: 'Spicy Green Chilli Cheese Bun',
    description: 'Green chili cream cheese filling, fluffy Korean bun.',
    price: '159/-',
    category: 'korean-buns',
    image: '/images/menu/korean/green-chilli-bun.jpg'
  },
  {
    id: 'd2',
    name: 'Classic Garlic Cheese Bun',
    description: 'Cream cheese & roasted garlic filling, butter-brushed top.',
    price: '159/-',
    category: 'korean-buns',
    image: '/images/menu/korean/garlic-cheese-bun.jpg'
  },
  {
    id: 'd3',
    name: 'Sweet Corn Cheese Bun',
    description: 'Sweet corn kernels, cream cheese, butter glaze.',
    price: '159/-',
    category: 'korean-buns',
    image: '/images/menu/korean/sweet-corn-bun.jpg'
  },

  // --- DONUTS ---
  {
    id: 'd4',
    name: 'Chocolate Fudge Bomb',
    description: 'Double chocolate, rich chocolate ganache, chocolate chips.',
    price: '89/-',
    category: 'donuts',
    image: '/images/menu/donuts/chocolate-fudge.jpg'
  },
  {
    id: 'd5',
    name: 'Matcha White Chocolate',
    description: 'Japanese matcha glaze, white chocolate drizzle.',
    price: '89/-',
    category: 'donuts',
    image: '/images/menu/donuts/matcha-white.jpg'
  },
  {
    id: 'd6',
    name: 'Cinnamon Sugar Classic',
    description: 'Traditional cinnamon sugar coating, gateway donut.',
    price: '89/-',
    category: 'donuts',
    image: '/images/menu/donuts/cinnamon-sugar.jpg'
  },

  // --- JUICES ---
  {
    id: 'dr1',
    name: 'ABC Immunity Boost',
    description: 'Apple, Beetroot, Carrot Deep red color, Instagram-worthy, immunity classic.',
    price: '89/-',
    category: 'juices',
    image: '/images/menu/juices/abc-boost.jpg'
  },
  {
    id: 'dr2',
    name: 'Green Detox',
    description: 'Spinach, cucumber, apple, lemon, ginger Health signal, actually tastes good.',
    price: '99/-',
    category: 'juices',
    image: '/images/menu/juices/green-detox.jpg'
  },
  {
    id: 'dr3',
    name: 'Ginger Carrot Blast',
    description: 'Fresh carrot, ginger, black salt Digestive + energizing.',
    price: '79/-',
    category: 'juices',
    image: '/images/menu/juices/ginger-carrot.jpg'
  },
  {
    id: 'dr4',
    name: 'Watermelon Cooler',
    description: 'Fresh watermelon, mint, lime Summer refresher, budget-friendly.',
    price: '69/-',
    category: 'juices',
    image: '/images/menu/juices/watermelon-cooler.jpg'
  },
  {
    id: 'dr5',
    name: 'Orange Sunrise',
    description: 'Fresh orange, ginger shot, honey Morning energy, classic.',
    price: '79/-',
    category: 'juices',
    image: '/images/menu/juices/orange-sunrise.jpg'
  },
  {
    id: 'dr6',
    name: 'Pineapple Ginger',
    description: 'Pineapple, ginger, black salt Tropical, digestiv.',
    price: '89/-',
    category: 'juices',
    image: '/images/menu/juices/pineapple-ginger.jpg'
  },
  {
    id: 'dr7',
    name: 'Pomegranate Power',
    description: 'Fresh pomegranate, lemon, mint Antioxidant-rich, premium drink.',
    price: '99/-',
    category: 'juices',
    image: '/images/menu/juices/pomegranate-power.jpg'
  },
];
