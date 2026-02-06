
import { Product, Testimonial } from './types';

export const COLORS = {
  blushPink: '#F48C8C',
  blushPinkLight: '#F7A1A1',
  softCream: '#FFF8EF',
  sageGreen: '#B7C6B1',
  mutedGold: '#E8B75C',
  warmYellow: '#F2D27C',
  softPeach: '#F6B1A8',
  pastelTeal: '#9FD6C8',
  lightRoseShadow: '#FAD1CF'
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eternal Love Combo',
    description: 'A romantic mix of luxury chocolates, a mini polaroid frame, and a personalized love note.',
    price: 1499,
    images: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1549465220-1d8c9d9c6703?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'valentine',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Artisan Chocolate Box',
    description: '12 handcrafted truffles using premium Belgian chocolate, gift-wrapped with a silk ribbon.',
    price: 899,
    images: [
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1553452118-621e1f860f43?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526081347589-7fa3cb462de4?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'chocolate',
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Vintage Resin Frame',
    description: 'Hand-poured resin frame featuring real dried baby’s breath and elegant gold leaf flakes.',
    price: 1200,
    images: [
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'photo',
  },
  {
    id: '4',
    name: 'Handwritten Love Scrolls',
    description: 'Your heart poured onto premium parchment paper, tied with a custom wax seal.',
    price: 450,
    images: [
      'https://images.unsplash.com/photo-1528459199957-0ff28496a7f6?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1586075010633-2440ff4ff6a3?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'notes',
  },
  {
    id: '5',
    name: 'Sweetheart Bouquet',
    description: 'A stunning arrangement of Ferrero Rocher and silk roses in a blush pink wrap.',
    price: 1850,
    images: [
      'https://images.unsplash.com/photo-1523199455310-87b16c09e1c8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'valentine',
    isFeatured: true,
  },
  {
    id: '6',
    name: 'Personalized Initial Keychain',
    description: 'Custom resin letters with your choice of glitter, flowers, or gold foil.',
    price: 299,
    images: [
      'https://images.unsplash.com/photo-1622560853916-20f06f5eebb7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&q=80&w=800'
    ],
    category: 'combo',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ananya S.',
    text: 'The packaging was so cute! My husband loved the chocolate bouquet. Truly premium.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '2',
    name: 'Rohan M.',
    text: 'Best anniversary gift ever. The resin frame is so aesthetic and high quality.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: '3',
    name: 'Priya K.',
    text: 'Loved the handwritten notes. It added such a personal touch to the combo!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  }
];
