export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// Temporary A9 checkpoint data aligned to seeded Supabase category IDs (removed in A10).
export const products: Product[] = [
  // Stationery (DB id: 3)
  {
    id: 'prod-notebook-spiral',
    categoryId: '3',
    name: 'Campus Ruled Spiral Notebook',
    price: 120,
    quantity: '200 Pages (A4)',
    image:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-gel-pens',
    categoryId: '3',
    name: 'Smooth Ink Gel Pen Set',
    price: 95,
    quantity: 'Pack of 5',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-sticky-notes',
    categoryId: '3',
    name: 'Pastel Sticky Index Tabs',
    price: 65,
    quantity: '300 Sheets',
    image:
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
  },

  // Snacks & Beverages (DB id: 4)
  {
    id: 'prod-cold-coffee',
    categoryId: '4',
    name: 'Iced Classic Cold Coffee',
    price: 55,
    quantity: '250 ml Can',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-trail-mix',
    categoryId: '4',
    name: 'Roasted Nut & Berry Trail Mix',
    price: 110,
    quantity: '150 g Pouch',
    image:
      'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
  },

  // Study Accessories (DB id: 5)
  {
    id: 'prod-desk-lamp',
    categoryId: '5',
    name: 'Rechargeable LED Study Lamp',
    price: 499,
    quantity: '1 Unit (USB-C)',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-laptop-stand',
    categoryId: '5',
    name: 'Foldable Aluminum Laptop Stand',
    price: 649,
    quantity: '1 Unit + Pouch',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
  },

  // Water Bottles (DB id: 6)
  {
    id: 'prod-steel-flask',
    categoryId: '6',
    name: 'Insulated Stainless Steel Flask',
    price: 449,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-sports-sipper',
    categoryId: '6',
    name: 'Matte Tritan Campus Sipper',
    price: 279,
    quantity: '1 Litre',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
  },

  // Room Essentials (DB id: 7)
  {
    id: 'prod-laundry-bag',
    categoryId: '7',
    name: 'Foldable Mesh Laundry Hamper',
    price: 299,
    quantity: '1 Basket (45 L)',
    image:
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-mug-set',
    categoryId: '7',
    name: 'Ceramic Hostel Coffee Mug',
    price: 185,
    quantity: '320 ml',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
  },
];
