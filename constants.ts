
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'cat-grocery', name: 'Grocery & Essentials', image: 'https://picsum.photos/seed/grocery/200/200' },
  { id: 'cat-electronics', name: 'Electronics', image: 'https://picsum.photos/seed/elec/200/200' },
  { id: 'cat-gadgets', name: 'Gadgets & Tech', image: 'https://picsum.photos/seed/gadget/200/200' },
  { id: 'cat-footwear', name: 'Footwear', image: 'https://picsum.photos/seed/shoes/200/200' },
  { id: 'cat-alcohol', name: 'Beer, Wine & Spirits', image: 'https://picsum.photos/seed/wine/200/200' },
  { id: 'cat-stationery', name: 'Stationery', image: 'https://picsum.photos/seed/pencil/200/200' },
  { id: 'cat-toys', name: 'Toys & Games', image: 'https://picsum.photos/seed/toy/200/200' },
  { id: 'cat-crockery', name: 'Crockery & Home', image: 'https://picsum.photos/seed/cup/200/200' },
  { id: 'cat-munchies', name: 'Munchies & Snacks', image: 'https://picsum.photos/seed/chips/200/200' },
  { id: 'cat-drinks', name: 'Cold Drinks & Juices', image: 'https://picsum.photos/seed/juice/200/200' },
];

export const PRODUCTS: Product[] = [
  // Grocery
  { id: 'p1', name: 'Fresh Tomato', weight: '500g', price: 24, originalPrice: 30, image: 'https://picsum.photos/seed/tomato/300/300', category: 'cat-grocery', brand: 'Farm Fresh' },
  { id: 'p2', name: 'Amul Taaza Milk', weight: '500ml', price: 27, originalPrice: 28, image: 'https://picsum.photos/seed/milk/300/300', category: 'cat-grocery', brand: 'Amul' },
  { id: 'p9', name: 'Banana Robusta', weight: '1kg', price: 65, originalPrice: 80, image: 'https://picsum.photos/seed/banana/300/300', category: 'cat-grocery', brand: 'Organic' },
  
  // Electronics
  { id: 'e1', name: 'Boat Bassheads 100', weight: '1 unit', price: 399, originalPrice: 999, image: 'https://picsum.photos/seed/earphone/300/300', category: 'cat-electronics', brand: 'boAt' },
  { id: 'e2', name: 'Duracell AA Batteries', weight: '4 units', price: 180, image: 'https://picsum.photos/seed/battery/300/300', category: 'cat-electronics', brand: 'Duracell' },
  
  // Gadgets
  { id: 'g1', name: 'Smart Fitness Band', weight: '1 unit', price: 1299, originalPrice: 2499, image: 'https://picsum.photos/seed/watch/300/300', category: 'cat-gadgets', brand: 'Noise' },
  { id: 'g2', name: '10000mAh Power Bank', weight: '1 unit', price: 899, originalPrice: 1599, image: 'https://picsum.photos/seed/power/300/300', category: 'cat-gadgets', brand: 'Mi' },
  
  // Footwear
  { id: 'f1', name: 'Men\'s Running Sneakers', weight: '1 pair', price: 1499, originalPrice: 2999, image: 'https://picsum.photos/seed/sneakers/300/300', category: 'cat-footwear', brand: 'Sparx' },
  { id: 'f2', name: 'Casual Flip Flops', weight: '1 pair', price: 299, originalPrice: 499, image: 'https://picsum.photos/seed/flipflop/300/300', category: 'cat-footwear', brand: 'Bata' },
  { id: 'f3', name: 'Women\'s Comfort Sandals', weight: '1 pair', price: 899, originalPrice: 1299, image: 'https://picsum.photos/seed/sandal/300/300', category: 'cat-footwear', brand: 'Liberty' },
  { id: 'f4', name: 'Canvas Walking Shoes', weight: '1 pair', price: 599, originalPrice: 999, image: 'https://picsum.photos/seed/canvas/300/300', category: 'cat-footwear', brand: 'Campus' },

  // Alcohol (New Category)
  { id: 'a1', name: 'Kingfisher Premium Beer', weight: '650ml', price: 180, originalPrice: 200, image: 'https://picsum.photos/seed/beer1/300/300', category: 'cat-alcohol', brand: 'Kingfisher' },
  { id: 'a2', name: 'Bira 91 White Ale', weight: '330ml Can', price: 140, originalPrice: 160, image: 'https://picsum.photos/seed/beer2/300/300', category: 'cat-alcohol', brand: 'Bira 91' },
  { id: 'a3', name: 'Jacob\'s Creek Red Wine', weight: '750ml', price: 1150, originalPrice: 1300, image: 'https://picsum.photos/seed/wine1/300/300', category: 'cat-alcohol', brand: 'Jacob\'s Creek' },
  { id: 'a4', name: 'Sula Shiraz Cabernet', weight: '750ml', price: 850, image: 'https://picsum.photos/seed/wine2/300/300', category: 'cat-alcohol', brand: 'Sula' },
  { id: 'a5', name: 'Johnnie Walker Black Label', weight: '750ml', price: 3450, originalPrice: 3800, image: 'https://picsum.photos/seed/whiskey/300/300', category: 'cat-alcohol', brand: 'Johnnie Walker' },
  { id: 'a6', name: 'Smirnoff Triple Distilled Vodka', weight: '750ml', price: 950, image: 'https://picsum.photos/seed/vodka/300/300', category: 'cat-alcohol', brand: 'Smirnoff' },

  // Stationery
  { id: 's1', name: 'Classmate Notebook', weight: '172 Pages', price: 60, image: 'https://picsum.photos/seed/note/300/300', category: 'cat-stationery', brand: 'Classmate' },
  { id: 's2', name: 'Parker Beta Pen', weight: '1 unit', price: 100, image: 'https://picsum.photos/seed/pen/300/300', category: 'cat-stationery', brand: 'Parker' },
  
  // Toys
  { id: 't1', name: 'Hot Wheels Car', weight: '1 unit', price: 149, image: 'https://picsum.photos/seed/hotwheels/300/300', category: 'cat-toys', brand: 'Mattel' },
  { id: 't2', name: 'Soft Teddy Bear', weight: '30cm', price: 499, originalPrice: 799, image: 'https://picsum.photos/seed/teddy/300/300', category: 'cat-toys', brand: 'Hamleys' },
  
  // Crockery
  { id: 'c1', name: 'Ceramic Coffee Mug', weight: '350ml', price: 250, image: 'https://picsum.photos/seed/mug/300/300', category: 'cat-crockery', brand: 'Clay Craft' },
  { id: 'c2', name: 'Glass Bowl Set', weight: '6 units', price: 850, originalPrice: 1200, image: 'https://picsum.photos/seed/bowl/300/300', category: 'cat-crockery', brand: 'Borosil' },

  // Munchies
  { id: 'p3', name: 'Lay\'s India\'s Magic Masala', weight: '50g', price: 20, image: 'https://picsum.photos/seed/chips/300/300', category: 'cat-munchies', brand: 'Lay\'s' },
  { id: 'p8', name: 'Cadbury Dairy Milk Silk', weight: '60g', price: 80, image: 'https://picsum.photos/seed/chocolate/300/300', category: 'cat-munchies', brand: 'Cadbury' },
  
  // Drinks
  { id: 'p4', name: 'Coca-Cola Zero Sugar', weight: '300ml', price: 40, image: 'https://picsum.photos/seed/coke/300/300', category: 'cat-drinks', brand: 'Coca-Cola' },
];

export const PRIMARY_COLOR = '#ffce00'; // MinuteMart Yellow
export const SECONDARY_COLOR = '#0c831f'; // MinuteMart Green
