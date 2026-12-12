-- 1. Seed remaining campus categories (safe if 'Stationery' was added manually in Table Editor)
INSERT INTO public.category (name, image)
VALUES
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80'),
  ('Snacks & Beverages', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80'),
  ('Study Accessories', 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80'),
  ('Water Bottles', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80')
ON CONFLICT (name) DO NOTHING;

-- 2. Seed 16 distinct campus products across all 5 categories
-- Counts: Stationery (5, odd), Snacks & Beverages (3, odd), Study Accessories (3, odd),
-- Water Bottles (2), Room Essentials (3, odd)
INSERT INTO public.products (name, image, quantity, price, category_id, stock, is_available)
VALUES
  -- Stationery (5 products)
  (
    'Campus Ruled Spiral Notebook',
    'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
    '200 Pages (A4)',
    120.00,
    (SELECT id FROM public.category WHERE name = 'Stationery'),
    35,
    TRUE
  ),
  (
    'Smooth Ink Gel Pen Set',
    'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
    'Pack of 5',
    95.00,
    (SELECT id FROM public.category WHERE name = 'Stationery'),
    50,
    TRUE
  ),
  (
    'Pastel Sticky Index Tabs',
    'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=600&q=80',
    '300 Sheets',
    65.00,
    (SELECT id FROM public.category WHERE name = 'Stationery'),
    40,
    TRUE
  ),
  (
    'Dual-Tip Exam Highlighter Pack',
    'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
    'Pack of 4',
    85.00,
    (SELECT id FROM public.category WHERE name = 'Stationery'),
    28,
    TRUE
  ),
  (
    'Graph & Lab Practical Pad',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
    '100 Sheets',
    75.00,
    (SELECT id FROM public.category WHERE name = 'Stationery'),
    24,
    TRUE
  ),

  -- Snacks & Beverages (3 products)
  (
    'Iced Classic Cold Coffee',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    '250 ml Can',
    55.00,
    (SELECT id FROM public.category WHERE name = 'Snacks & Beverages'),
    45,
    TRUE
  ),
  (
    'Roasted Nut & Berry Trail Mix',
    'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
    '150 g Pouch',
    110.00,
    (SELECT id FROM public.category WHERE name = 'Snacks & Beverages'),
    30,
    TRUE
  ),
  (
    'Dark Cocoa Oat Energy Bar',
    'https://images.unsplash.com/photo-1622484212850-eb596d769edc?auto=format&fit=crop&w=600&q=80',
    'Pack of 2 (90 g)',
    80.00,
    (SELECT id FROM public.category WHERE name = 'Snacks & Beverages'),
    60,
    TRUE
  ),

  -- Study Accessories (3 products)
  (
    'Rechargeable LED Study Lamp',
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    '1 Unit (USB-C)',
    499.00,
    (SELECT id FROM public.category WHERE name = 'Study Accessories'),
    15,
    TRUE
  ),
  (
    'Foldable Aluminum Laptop Stand',
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    '1 Unit + Pouch',
    649.00,
    (SELECT id FROM public.category WHERE name = 'Study Accessories'),
    12,
    TRUE
  ),
  (
    'Canvas Zipper Pencil & Cable Pouch',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    '1 Medium Pouch',
    179.00,
    (SELECT id FROM public.category WHERE name = 'Study Accessories'),
    22,
    TRUE
  ),

  -- Water Bottles (2 products)
  (
    'Insulated Stainless Steel Flask',
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    '750 ml',
    449.00,
    (SELECT id FROM public.category WHERE name = 'Water Bottles'),
    18,
    TRUE
  ),
  (
    'Matte Tritan Campus Sipper',
    'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=80',
    '1 Litre',
    279.00,
    (SELECT id FROM public.category WHERE name = 'Water Bottles'),
    25,
    TRUE
  ),

  -- Room Essentials (3 products)
  (
    'Foldable Mesh Laundry Hamper',
    'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=600&q=80',
    '1 Basket (45 L)',
    299.00,
    (SELECT id FROM public.category WHERE name = 'Room Essentials'),
    14,
    TRUE
  ),
  (
    'Ceramic Hostel Coffee Mug',
    'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80',
    '320 ml',
    185.00,
    (SELECT id FROM public.category WHERE name = 'Room Essentials'),
    26,
    TRUE
  ),
  (
    'Compact Bedside Desk Organizer',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
    '3-Slot Tray',
    240.00,
    (SELECT id FROM public.category WHERE name = 'Room Essentials'),
    19,
    TRUE
  );
