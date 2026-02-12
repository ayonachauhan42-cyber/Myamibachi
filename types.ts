export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  isPopular?: boolean;
  isSpicy?: boolean;
  image?: string;
}

export enum MenuCategory {
  STARTERS = 'Starters',
  BOWLS = 'Entrée Bowls',
  COMBOS = 'Combo Plates',
  BURRITOS = 'Hibachi Burritos',
  SIDES = 'Sides & Extras',
}

export interface NavItem {
  label: string;
  href: string;
}