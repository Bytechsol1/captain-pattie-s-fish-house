export interface Review {
  id: string;
  author: string;
  location?: string;
  date: string;
  source: string;
  rating: number;
  title: string;
  content: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: string;
  category: 'Appetizer' | 'Entree' | 'Beverage' | 'Dessert';
  highlight?: boolean;
  image?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface BusinessInfo {
  name: string;
  phone: string;
  address: string;
  cityStateZip: string;
  yearsInBusiness: number;
  description: string;
  hours: { day: string; time: string }[];
}