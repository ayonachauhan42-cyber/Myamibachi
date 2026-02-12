import { MenuCategory, MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Fried Pork Gyoza',
    description: 'Crispy dumplings filled with seasoned pork, served with ponzu dipping sauce.',
    price: '$6 - $8',
    category: MenuCategory.STARTERS,
    image: 'https://i0.wp.com/kennascooks.com/wp-content/uploads/2023/12/img_4198.jpg?resize=768%2C1024&ssl=1'
  },
  {
    id: 's2',
    name: 'Fried Chicken Gyoza',
    description: 'Crispy dumplings with savory chicken filling.',
    price: '$6 - $8',
    category: MenuCategory.STARTERS,
    image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's3',
    name: 'Asian Sweet Chili Wings',
    description: 'Topped with honey roasted peanuts and scallions.',
    price: '$10 - $14',
    category: MenuCategory.STARTERS,
    isPopular: true,
    isSpicy: true,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80'
  },

  // Burritos
  {
    id: 'b1',
    name: 'Steak Hibachi Burrito',
    description: 'Grilled steak with fried rice and hibachi vegetables wrapped in a burrito.',
    price: '$15 - $18',
    category: MenuCategory.BURRITOS,
    image: 'https://i0.wp.com/www.paloaltoonline.com/wp-content/uploads/2025/02/RWC_Fire-Hibachi_FEB2025_02.jpg?resize=780%2C944&ssl=1'
  },
  {
    id: 'b2',
    name: 'Chicken Hibachi Burrito',
    description: 'Juicy chicken with fried rice and veggies in burrito form.',
    price: '$13 - $16',
    category: MenuCategory.BURRITOS,
    image: 'https://tb-static.uber.com/prod/image-proc/processed_images/437682d7ead8629416986e90fca7da4f/0fb376d1da56c05644450062d25c5c84.jpeg'
  },

  // Combos
  {
    id: 'c1',
    name: 'The Miami Vice',
    description: 'Chicken, steak, and shrimp with rice, veg, and udon noodles (large combo).',
    price: '$28 - $32',
    category: MenuCategory.COMBOS,
    isPopular: true,
    image: 'https://chefjar.com/wp-content/uploads/2022/05/shrimp-yaki-udon-1.jpg'
  },
  {
    id: 'c2',
    name: 'Filet Mignon & Shrimp Combo',
    description: 'With rice & veggies.',
    price: '$24 - $28',
    category: MenuCategory.COMBOS,
    image: 'https://natashaskitchen.com/wp-content/uploads/2022/02/Surf-and-Turf-steak-and-shrimp-3.jpg'
  },
  {
    id: 'c3',
    name: 'Chicken & Shrimp Combo',
    description: 'With rice & veggies.',
    price: '$22 - $26',
    category: MenuCategory.COMBOS,
    isPopular: true,
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'c4',
    name: 'Filet Mignon & Chicken Combo',
    description: 'With fried rice & veggies.',
    price: '$23 - $27',
    category: MenuCategory.COMBOS,
    image: 'https://media.istockphoto.com/id/1195098231/photo/combo-fajita-top-down-photo-of-mexican-steak-and-chicken-fajitas-in-iron-skillet-with-corn.jpg?s=1024x1024&w=is&k=20&c=EuPct-kJGENwTfhobsm73Qhq6HpkjZmDWDqPy_EJb1k='
  },
  {
    id: 'c5',
    name: 'Steak & Shrimp with Udon & Veggies',
    description: 'Premium combo with udon noodles.',
    price: '$26 - $30',
    category: MenuCategory.COMBOS,
    image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80'
  },
  
  // Bowls
  {
    id: 'e1',
    name: 'Filet Mignon with Fried Rice',
    description: 'Premium tender steak with sides.',
    price: '$20 - $24',
    category: MenuCategory.BOWLS,
    image: 'https://www.5boysbaker.com/wp-content/uploads/2022/08/steak-fried-rice.jpg'
  },
  {
    id: 'e2',
    name: 'Chicken with Fried Rice & Veg',
    description: 'Classic grilled chicken.',
    price: '$16 - $19',
    category: MenuCategory.BOWLS,
    image: 'https://deliciouslysprinkled.com/wp-content/uploads/2020/06/EASY-CHICKEN-FRIED-RICE-RECIPE24545-500x375.jpg'
  },

  // Sides
  {
    id: 'sd1',
    name: 'Fried Rice',
    description: 'Signature dish base.',
    price: '$5 - $8',
    category: MenuCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sd2',
    name: 'Udon Noodles',
    description: 'Thick Japanese noodles.',
    price: '$6 - $9',
    category: MenuCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1618841557871-b4664fbf0cb3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sd3',
    name: 'Grilled Filet Mignon',
    description: 'Available as side protein.',
    price: '$12 - $15',
    category: MenuCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sd4',
    name: 'Grilled Chicken',
    description: 'Side portion.',
    price: '$8 - $10',
    category: MenuCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'sd5',
    name: 'Shrimp',
    description: 'Side portion.',
    price: '$9 - $12',
    category: MenuCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'
  }
];