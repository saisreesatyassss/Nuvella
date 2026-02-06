
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'valentine' | 'chocolate' | 'photo' | 'combo' | 'notes';
  isFeatured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  avatar: string;
}

export enum Page {
  Home = 'home',
  Products = 'products',
  Valentine = 'valentine'
}
