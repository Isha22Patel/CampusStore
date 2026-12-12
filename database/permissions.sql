-- 1. Inspect existing policies and privileges before applying changes
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

SELECT schemaname, tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- 2. Ensure schema usage and enforce strict read-only table privileges
GRANT USAGE ON SCHEMA public TO anon, authenticated;

REVOKE ALL ON TABLE public.category FROM anon, authenticated;
REVOKE ALL ON TABLE public.products FROM anon, authenticated;

GRANT SELECT ON TABLE public.category TO anon, authenticated;
GRANT SELECT ON TABLE public.products TO anon, authenticated;

-- 3. Keep Row Level Security enabled on both tables
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Create idempotent read-only SELECT policies (avoiding duplicates)
DROP POLICY IF EXISTS "Public read categories" ON public.category;
CREATE POLICY "Public read categories"
  ON public.category
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public read available products" ON public.products;
CREATE POLICY "Public read available products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- 5. Verify final role privileges (should show ONLY SELECT for anon and authenticated)
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee, privilege_type;

-- 6. Verify final RLS policies
SELECT tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename, policyname;

-- ============================================================================
-- Optional Availability Toggle Test (run one at a time while testing Postman)
-- ============================================================================
-- Step A: Temporarily hide one product from public reads
-- UPDATE public.products SET is_available = FALSE WHERE name = 'Dark Cocoa Oat Energy Bar';

-- Step B: After confirming Postman GET hides it, restore availability
-- UPDATE public.products SET is_available = TRUE WHERE name = 'Dark Cocoa Oat Energy Bar';
