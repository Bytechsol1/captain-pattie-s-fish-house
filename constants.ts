import { BusinessInfo, MenuItem, Review, GalleryImage } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Captain Pattie's Fish House",
  phone: "(907) 235-5135",
  address: "4241 Homer Spit Rd",
  cityStateZip: "Homer, AK 99603",
  yearsInBusiness: 27,
  description: "Oceanfront view on the Homer Spit. Lunch & Dinner specializing in local seafood. A staple of Homer for over two decades.",
  hours: [
    { day: "Wednesday", time: "11:00 am - 8:00 pm" },
    { day: "Sunday", time: "11:00 am - 8:00 pm" },
    { day: "Daily (Seasonal)", time: "11:00 am - 8:00 pm" },
  ]
};

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'lutz19642021',
    date: '09/11/2025',
    source: 'TripAdvisor',
    rating: 5,
    title: 'Outstanding meal with views to love.',
    content: 'We were warmly welcomed upon arrival, setting a positive tone for the afternoon. The location is truly unbeatable, situated directly on the water with stunning views. To start, we shared the smoked salmon appetizer, which was outstanding. For entrées, we enjoyed the clam chowder and the Seafood Fettuccine, both of which were excellent.'
  },
  {
    id: '2',
    author: 'ACRJK',
    date: '08/24/2025',
    source: 'TripAdvisor',
    rating: 4,
    title: 'Saturday Night Out on the Spit',
    content: 'We had a very nice Saturday night dinner at Captain Patties. The two of us shared two entrees - Grilled Halibut and Grilled Scallops. Of the two, we preferred the halibut. It was very good while the scallops were so so. Staff who seated and served us were friendly and professional.'
  },
  {
    id: '3',
    author: 'Victor B',
    location: 'Tucson, Arizona',
    date: '08/21/2025',
    source: 'TripAdvisor',
    rating: 5,
    title: 'Best halibut fish and chips around!',
    content: 'So much to love at this place. Amazing Halibut fish and chips and the chowder was to die for! The views were also great from virtually every table. Jamie, our server was fast and friendly. Ice cold beer (literally with ice on the glass).'
  },
  {
    id: '4',
    author: 'Diane m',
    location: 'Glasgow, United Kingdom',
    date: '08/09/2025',
    source: 'TripAdvisor',
    rating: 5,
    title: 'Excellent seafood',
    content: 'Went for dinner while visiting Homer. Not a fancy place but decor / atmosphere very sea side. Menu limited but what is on menu mostly fish. Friendly staff and great food, not to be missed.'
  },
  {
    id: '5',
    author: 'Kathie K',
    date: '08/04/2025',
    source: 'TripAdvisor',
    rating: 5,
    title: 'A great place to eat fresh fish/ seafood',
    content: 'Fantastic meal with a beautiful view! We had the sea sampler, baked salmon and grilled shrimp. All of our food was amazing! Our wait staff was very helpful and kind!'
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'app-1',
    name: 'Smoked Salmon Appetizer',
    description: 'Served with signature "butterfly" crackers with a rich buttery flavor.',
    category: 'Appetizer',
    highlight: true,
    price: '$18',
    image: 'https://images.unsplash.com/photo-1519708227418-e8b3d688581e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'app-2',
    name: 'Award-Winning Clam Chowder',
    description: 'Generously filled with large clams, authentic and hearty. A local legend.',
    category: 'Appetizer',
    highlight: true,
    price: '$12',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-1',
    name: 'Halibut Fish & Chips',
    description: 'Local favorite. Freshly caught halibut in a crispy golden batter, served with fries.',
    category: 'Entree',
    highlight: true,
    price: '$28',
    image: 'https://images.unsplash.com/photo-1579208575606-259722ea2f36?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-2',
    name: 'Seafood Fettuccine',
    description: 'Perfectly cooked scallops and shrimp in a creamy, flavorful garlic sauce.',
    category: 'Entree',
    price: '$34',
    image: 'https://images.unsplash.com/photo-1563379141433-d6c1717f53f8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-3',
    name: 'Grilled Halibut',
    description: 'Fresh fillet grilled to perfection, seasoned lightly to let the fresh flavor shine.',
    category: 'Entree',
    price: '$32',
    image: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-4',
    name: 'The Sea Sampler',
    description: 'A taste of everything the ocean has to offer: Halibut, Salmon, Shrimp, and Scallops.',
    category: 'Entree',
    price: '$42',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-5',
    name: 'Baked Salmon',
    description: 'Wild Alaskan salmon baked with fresh herbs and lemon.',
    category: 'Entree',
    price: '$30',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4974?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ent-6',
    name: 'Grilled Scallops',
    description: 'Tender scallops grilled and seasoned, served with seasonal vegetables.',
    category: 'Entree',
    price: '$36',
    image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'des-1',
    name: 'New York Cheesecake',
    description: 'Classic rich and creamy cheesecake with a graham cracker crust.',
    category: 'Dessert',
    price: '$10',
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3dfcd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'des-2',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    category: 'Dessert',
    price: '$12',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bev-1',
    name: 'Alaskan Amber',
    description: 'Local smooth, alt-style ale.',
    category: 'Beverage',
    price: '$8',
    image: 'https://images.unsplash.com/photo-1586996292898-71f4075459dc?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bev-2',
    name: 'Homer Pinot Noir',
    description: 'A fine selection of red wine to pair with your steak or heartier fish.',
    category: 'Beverage',
    price: '$14',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bev-3',
    name: 'Fresh Lemonade',
    description: 'Made fresh continually throughout the day.',
    category: 'Beverage',
    price: '$5',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1615141982880-13f5b04530af?auto=format&fit=crop&q=80&w=800', alt: 'Ocean View' },
  { id: '2', src: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&q=80&w=800', alt: 'Fresh Seafood Dish' },
  { id: '3', src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800', alt: 'Restaurant Interior' },
  { id: '4', src: 'https://images.unsplash.com/photo-1535400255456-9b65e77742d4?auto=format&fit=crop&q=80&w=800', alt: 'Homer Spit' },
  { id: '5', src: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800', alt: 'Grilled Fish' },
  { id: '6', src: 'https://images.unsplash.com/photo-1616091216791-a5360b5fc78a?auto=format&fit=crop&q=80&w=800', alt: 'Sunset View' },
  { id: '7', src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800', alt: 'Patio Dining' },
  { id: '8', src: 'https://images.unsplash.com/photo-1553603227-2358e3a6c313?auto=format&fit=crop&q=80&w=800', alt: 'Fresh Catch' },
];