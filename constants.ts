import { MenuItem, ExtraItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'sfaxien',
    name: 'Le Sfaxien',
    tagline: 'The Pride of the South',
    description: 'A legendary combination representing the heart of Sfax.',
    ingredients: ['Kafteji double œufs', 'Merguez Mselli', 'Gruyère'],
    price: 13.9,
    isSignature: true,
  },
  {
    id: 'tunisois',
    name: 'Le Tunisois',
    tagline: 'Capital Taste',
    description: 'The urban favorite with authentic flavors.',
    ingredients: ['Kafteji double œufs', 'Bnadek', 'Gruyère'],
    price: 13.9,
    isSignature: true,
  },
  {
    id: 'matador',
    name: 'Le Matador',
    tagline: 'The Signature',
    description: 'Our namesake masterpiece. Bold, filling, and unforgettable.',
    ingredients: ['Thon', 'Œuf', 'Merguez (3 pieces)'],
    price: 12.5,
    isSignature: true,
  },
  {
    id: 'carnivore',
    name: 'Le Carnivore',
    tagline: "Meat Lover's Dream",
    description: 'Pure protein satisfying your deepest hunger.',
    ingredients: ['Viande Hachée', 'Œuf', 'Fromage'],
    price: 12.0,
    isSignature: false,
  },
  {
    id: 'mokli',
    name: 'El Mokli',
    tagline: 'Street Classic',
    description: 'The essential fried delight.',
    ingredients: ['Sauce Mokli', 'Œuf', 'Merguez'],
    price: 9.5,
    isSignature: false,
  },
];

export const EXTRAS: ExtraItem[] = [
  { name: 'Cheddar', price: 1.0 },
  { name: 'Gruyère Maasdam', price: 3.5 },
];

export const CATEGORIES = [
  "Pizza", "Burger", "Filet Andalous", "Mallorca", "Cheesecake", "Mlewi", "Makloub", "Baguette Farcie"
];