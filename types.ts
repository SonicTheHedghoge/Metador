export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  tagline?: string; // e.g. "The Pride of the South"
  isSignature?: boolean;
}

export interface ExtraItem {
  name: string;
  price: number;
}

export interface Hours {
  season: 'Winter' | 'Summer';
  open: string;
  close: string;
}