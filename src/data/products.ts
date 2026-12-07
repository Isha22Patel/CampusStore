export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'prod-notebook-spiral',
    categoryId: 'stationery',
    name: 'Campus Ruled Spiral Notebook',
    price: 120,
    quantity: '200 Pages (A4)',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-gel-pens',
    categoryId: 'stationery',
    name: 'Smooth Ink Gel Pen Set',
    price: 95,
    quantity: 'Pack of 5',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-sticky-notes',
    categoryId: 'stationery',
    name: 'Pastel Sticky Index Tabs',
    price: 65,
    quantity: '300 Sheets',
    image:
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
  },

  // Snacks & Beverages
  {
    id: 'prod-cold-coffee',
    categoryId: 'snacks',
    name: 'Iced Classic Cold Coffee',
    price: 55,
    quantity: '250 ml Can',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-trail-mix',
    categoryId: 'snacks',
    name: 'Roasted Nut & Berry Trail Mix',
    price: 110,
    quantity: '150 g Pouch',
    image:
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
  },

  // Study Accessories
  {
    id: 'prod-desk-lamp',
    categoryId: 'study-accessories',
    name: 'Rechargeable LED Study Lamp',
    price: 499,
    quantity: '1 Unit (USB-C)',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-laptop-stand',
    categoryId: 'study-accessories',
    name: 'Foldable Aluminum Laptop Stand',
    price: 649,
    quantity: '1 Unit + Pouch',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
  },

  // Water Bottles
  {
    id: 'prod-steel-flask',
    categoryId: 'water-bottles',
    name: 'Insulated Stainless Steel Flask',
    price: 449,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-sports-sipper',
    categoryId: 'water-bottles',
    name: 'Matte Tritan Campus Sipper',
    price: 279,
    quantity: '1 Litre',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
  },

  // Room Essentials
  {
    id: 'prod-laundry-bag',
    categoryId: 'room-essentials',
    name: 'Foldable Mesh Laundry Hamper',
    price: 299,
    quantity: '1 Basket (45 L)',
    image:
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-mug-set',
    categoryId: 'room-essentials',
    name: 'Ceramic Hostel Coffee Mug',
    price: 185,
    quantity: '320 ml',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
  },
];
