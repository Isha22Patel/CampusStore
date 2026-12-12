-- CampusStore — Assignment 7: SQL Query Exercises
-- Run each query individually in the Supabase SQL Editor and inspect results.

-- 1a. List all categories
SELECT id, name, image, created_at
FROM public.category
ORDER BY id ASC;

-- 1b. List all products
SELECT id, name, quantity, price, category_id, stock, is_available, created_at
FROM public.products
ORDER BY id ASC;

-- 2. List products belonging to one selected category (e.g., Stationery)
SELECT p.id, p.name, p.quantity, p.price, p.category_id
FROM public.products AS p
INNER JOIN public.category AS c
  ON p.category_id = c.id
WHERE c.name = 'Stationery'
ORDER BY p.id ASC;

-- 3. Find products by a case-insensitive partial name (ILIKE)
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE name ILIKE '%coffee%'
ORDER BY name ASC;

-- 4. List products priced below ₹100, sorted by ascending price
SELECT id, name, quantity, price, category_id
FROM public.products
WHERE price < 100
ORDER BY price ASC, name ASC;

-- 5. Join products to category names
SELECT
  p.id AS product_id,
  p.name AS product_name,
  c.name AS category_name,
  p.quantity,
  p.price
FROM public.products AS p
INNER JOIN public.category AS c
  ON p.category_id = c.id
ORDER BY c.name ASC, p.price ASC;

-- 6. Count products per category, including categories without products (LEFT JOIN + GROUP BY)
SELECT
  c.id AS category_id,
  c.name AS category_name,
  COUNT(p.id) AS product_count
FROM public.category AS c
LEFT JOIN public.products AS p
  ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id ASC;

-- 7. Update one product's image URL using a targeted WHERE clause and verify the updated row
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80'
WHERE name = 'Campus Ruled Spiral Notebook';

SELECT id, name, image, price, category_id
FROM public.products
WHERE name = 'Campus Ruled Spiral Notebook';
