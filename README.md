# CampusStore

CampusStore is a mobile campus-essentials browsing application built with React Native, Expo, TypeScript, and Expo Router. Designed for university students, it provides a clean, fast interface to explore everyday campus items across Stationery, Snacks & Beverages, Study Accessories, Water Bottles, and Room Essentials.

> **Note:** CampusStore is strictly a product-browsing interface. Cart checkout, payments, authentication, and persistent storage are intentionally excluded per the project specification.

---

## Features

- **Campus Header & Safe Area Support:** Responsive horizontal Flexbox header showing the CampusStore brand, tagline (`"Ready for your next class"`), and campus location (`North Quad`).
- **Controlled Search Preview:** Controlled `TextInput` using `useState` with a conditional **Clear** button and live `"Searching for: [query]"` preview banner.
- **Responsive Category Grid:** Two-column Flexbox category layout rendered from typed `Category[]` data using `.map()` and reusable `CategoryCard` components.
- **Stack & Tab Navigation:** Root `Stack` navigator managing bottom tabs (`Home` and `Explore`) and pushing dynamic `category/[id]` detail screens.
- **Filtered Two-Column Product Grid:** `FlatList` with `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`, and `ListEmptyComponent` rendering reusable `ProductCard` items with `₹` pricing and safe image fallbacks.
- **Distinct Edge-Case States:** Separate handling for invalid category IDs (`"Category not found"`) and valid categories with zero products (dashed empty-state card).
- **Placeholder Add Action:** Pressing `ADD` on any product triggers a product-specific `Alert` announcing `"Cart functionality coming soon!"`.

---

## Technologies Used

- **React Native** (Core components: `SafeAreaView` from `react-native-safe-area-context`, `View`, `Text`, `ScrollView`, `TextInput`, `Pressable`, `Image`, `Alert`, `FlatList`, `StyleSheet`)
- **Expo** (`~58.1.2`)
- **Expo Router** (`~58.0.35` — `Stack`, `Tabs`, `useRouter`, `useLocalSearchParams`)
- **Supabase JS SDK** (`@supabase/supabase-js` + PostgreSQL Data API with RLS)
- **TypeScript / TSX** (strict mode enabled)

---

## Installation & Execution

1. **Navigate to the project directory:**
   ```bash
   cd CampusStore
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Configure Supabase environment variables:**
   Copy `.env.example` to `.env` and add your Supabase **Project URL** and **Publishable key** (`.env` is gitignored and must never be committed):
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=your-publishable-key
   ```

4. **Run TypeScript type-checking:**
   ```bash
   npx tsc --noEmit
   ```

5. **Start the Expo development server:**
   ```bash
   npx expo start -c
   ```

6. **Open the application:**
   - Scan the QR code using **Expo Go** on Android or iOS.
   - Or press `a` for Android Emulator, `i` for iOS Simulator, or `w` for Web.

---

## Folder Structure

```text
CampusStore/
├── database/
│   ├── schema.sql                 # Relational PostgreSQL tables, constraints, and RLS setup
│   ├── seed.sql                   # 5 categories and 16 campus products resolved by name
│   ├── queries.sql                # SQL query exercises (filter, ILIKE, JOIN, COUNT, UPDATE)
│   └── permissions.sql            # Read-only grants and RLS policies for anon/authenticated
├── utils/
│   └── supabase.ts                # Supabase client & missing-config guard
├── assets/
│   └── images/
│       └── tabIcons/
│           ├── home.png
│           └── explore.png
├── src/
│   ├── app/
│   │   ├── _layout.tsx            # Root Stack navigator (tabs + category/[id])
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx        # Bottom Tab navigator (Home + Explore)
│   │   │   ├── index.tsx          # Home screen (live Supabase categories + search preview)
│   │   │   └── explore.tsx        # Explore tab (campus store hours, pickup desk & info)
│   │   └── category/
│   │       └── [id].tsx           # Dynamic category screen (Promise.all + FlatList + states)
│   ├── components/
│   │   ├── CategoryCard.tsx       # Reusable category card with image error fallback
│   │   └── ProductCard.tsx        # Reusable product card with ₹ price & ADD button
│   └── types/
│       ├── category.ts            # Category type definition (string-normalized id)
│       └── product.ts             # Product type definition (category_id, numeric price)
├── .env.example
├── .gitignore
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## Navigation Flow

```text
Root Stack (_layout.tsx)
├── (tabs) [_layout.tsx — headerShown: false]
│   ├── index.tsx ("Home")
│   │   └── Press CategoryCard
│   │         ──▶ router.push({ pathname: '/category/[id]', params: { id: category.id } })
│   └── explore.tsx ("Explore")
└── category/[id].tsx ("Category" — dynamic Stack title: category?.name ?? 'Category')
    └── Back button / Go Back ──▶ Returns to previous tab screen
```

---

## TypeScript Models & `category_id` Relationship

### `Category` (`src/types/category.ts`)
```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### `Product` (`src/types/product.ts`)
```ts
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
```

### How `category_id` Connects Categories and Products
In PostgreSQL, `public.products.category_id` is a `BIGINT` foreign key referencing `public.category(id)` (`ON DELETE RESTRICT`). When `HomeScreen` fetches categories from Supabase, it normalizes each numeric database `id` to a `string` for Expo Router navigation.

When a student taps a category on the Home screen, Expo Router passes `category.id` as the `[id]` route parameter to `src/app/category/[id].tsx`, which runs two independent queries concurrently via `Promise.all`:
1. `supabase.from('category').select('id, name, image').eq('id', numericCategoryId).maybeSingle()` fetches the category header details (returning `null` cleanly if the ID does not exist).
2. `supabase.from('products').select('id, name, image, category_id, quantity, price').eq('category_id', numericCategoryId).order('id', { ascending: true })` fetches only products matching that `category_id` on the server.

---

## Testing Scenarios

| Test Case | Steps | Expected Result |
|---|---|---|
| Open app | Launch CampusStore with valid `.env` | Opens directly to Home tab and loads live categories from Supabase |
| Missing `.env` config | Start Expo without `EXPO_PUBLIC_SUPABASE_URL` / `KEY` | Displays readable `"Could not load categories"` error card with `Retry` without crashing |
| Type & clear search | Enter `"notebook"`, then tap `Clear` | `"Searching for: notebook"` preview renders, then disappears on `Clear` |
| Open populated category | Tap `Stationery` (`3`) on Home | Fetches category + 5 products via `Promise.all`; renders 2-column `FlatList` with equal-width cards and layout-only spacer for odd count |
| Live DB update | Update a product's name or price in Supabase and reopen its category | Updated details appear immediately without editing source files |
| Open invalid ID | Open `/category/999999` or `/category/abc` | Displays `"Category not found"` view with `Go Back` button without crashing |
| Valid empty category | Open a category with zero available products | Header shows `0 products available` and `ListEmptyComponent` renders `"No products available yet"` |
| Press `ADD` | Tap `ADD` on any product card | Displays `Alert` with the exact product name and `"Cart functionality coming soon!"` |
| Back & tab navigation | Tap header Back, then switch `Explore` / `Home` | Returns cleanly to previous screen; both tabs remain responsive |
| Image failure fallback | Provide an unreachable image URL or test offline | `onError` triggers fallback box with item initials; app does not crash |

---

## Backend Database Schema (Assignment 6)

CampusStore uses **Supabase (PostgreSQL)** for its relational catalogue backend. Reproducible SQL is stored in [`database/schema.sql`](database/schema.sql), and environment variable placeholders are stored in [`.env.example`](.env.example).

### One-to-Many Relationship (`category` → `products`)

```text
public.category (1) ────────< public.products (many)
  id (PK, identity)  ◀──────   category_id (FK, NOT NULL, ON DELETE RESTRICT)
  name (UNIQUE, NOT NULL)      id (PK, identity)
  image (NOT NULL)             name (NOT NULL)
  created_at                   image (NOT NULL)
                               quantity (NOT NULL)
                               price (NUMERIC(10,2), CHECK price >= 0)
                               stock (INTEGER, DEFAULT 0, CHECK stock >= 0)
                               is_available (BOOLEAN, DEFAULT TRUE)
                               created_at
```

- **Primary Keys:** Both `public.category.id` and `public.products.id` use `BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY` so PostgreSQL generates unique numeric IDs automatically.
- **Foreign Key Integrity:** `public.products.category_id` references `public.category(id)` with `ON DELETE RESTRICT ON UPDATE CASCADE`. This guarantees every product belongs to an existing category and prevents deleting any category that still has products.
- **Validation Constraints:** `price >= 0` and `stock >= 0` reject invalid negative numbers at the database level, and `NOT NULL` / `UNIQUE` constraints prevent incomplete or duplicate category names.
- **Row Level Security (RLS):** RLS is enabled on both `public.category` and `public.products` with no broad write policies.

### Milestone Change Summary (A6)
- Added `database/schema.sql` with `public.category`, `public.products`, constraints, and RLS enabled.
- Added `.env.example` with empty `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` placeholders and updated `.gitignore` to ignore `.env` and `.env.*` while keeping `.env.example`.
- Documented the one-to-many database schema in `README.md`. The mobile app continues running cleanly on A5 local data until Assignment 9.

### Assignment 6 Verification Screenshots
![Table Editor showing category and products](image.png)
![NOT NULL constraint check](image-1.png)
![Negative price CHECK constraint](image-2.png)
![Foreign key constraint check](image-3.png)

---

## Seed Data & SQL Exercises (Assignment 7)

Reproducible catalogue seeding and verification queries are stored in [`database/seed.sql`](database/seed.sql) and [`database/queries.sql`](database/queries.sql).

- **Categories (5):** `Stationery`, `Snacks & Beverages`, `Study Accessories`, `Water Bottles`, `Room Essentials`.
- **Products (16):** Distributed across all 5 categories (`Stationery`: 5, `Snacks & Beverages`: 3, `Study Accessories`: 3, `Water Bottles`: 2, `Room Essentials`: 3), ensuring multiple odd-count categories for grid testing and items priced below ₹100 for filter queries.
- **Referential Resolution:** Product inserts look up `category.id` dynamically by category `name` rather than hardcoding sequential numeric IDs.
- **SQL Exercises Covered (`database/queries.sql`):** Listing all categories and products, filtering by category, `ILIKE` partial name search, `price < 100` sorted ascending, `INNER JOIN` with category names, `LEFT JOIN` + `GROUP BY` counts including empty categories, and a targeted `UPDATE` with `SELECT` verification.

### Milestone Change Summary (A7)
- Added `database/seed.sql` (5 campus categories + 16 products resolved via category names).
- Added `database/queries.sql` answering all 7 SQL query exercises.
- Documented A7 seed coverage and SQL exercises in `README.md`. The mobile app remains on A5 local data until Assignment 9.

![alt text](image-4.png)

![alt text](image-5.png)

![alt text](image-6.png)

![alt text](image-7.png)

![alt text](image-8.png)

![alt text](image-9.png)

---

## Data API Security & Postman Verification (Assignment 8)

CampusStore's Data API permissions and RLS policies are saved in [`database/permissions.sql`](database/permissions.sql).

### Security Model: Exposure vs Privileges vs Row Policies
1. **Table Exposure (Data API):** Exposes the `public` schema tables (`category` and `products`) over Supabase's REST Data API. Exposure alone only makes the endpoints reachable; it does not grant access by itself.
2. **Operation Privileges (`GRANT` / `REVOKE`):** Controls *what SQL actions* the `anon` and `authenticated` roles may perform on each table. `REVOKE ALL` followed by `GRANT SELECT` gives public client roles read-only access and blocks `INSERT`, `UPDATE`, and `DELETE` at the table-privilege level.
3. **Row-Level Security (`RLS` Policies):** Controls *which rows* are visible when a permitted `SELECT` runs.
   - `public.category`: `USING (true)` allows reading all public campus categories.
   - `public.products`: `USING (is_available = true)` exposes only available products.

### Why Secret Keys & Passwords Never Belong in Clients
Mobile apps ship their JavaScript bundles and `EXPO_PUBLIC_*` environment variables directly to user devices, where anyone can inspect them. The **publishable (anon) key** is safe for client apps because database `GRANT`s and `RLS` policies restrict it to read-only public rows. By contrast, the **database password** and **service-role / secret key** bypass RLS and have full write privileges, so they must never appear in mobile code, Postman public collections, screenshots, or Git commits.

### Postman Verification Checklist (Redacted)
Set two Postman headers on every request (never commit actual values):
- `apikey: <SUPABASE_PUBLISHABLE_KEY>`
- `Authorization: Bearer <SUPABASE_PUBLISHABLE_KEY>`

1. **GET all categories:**
   `GET <SUPABASE_URL>/rest/v1/category?select=*&order=id.asc` → `200 OK`, returns 5 categories.
2. **GET all available products:**
   `GET <SUPABASE_URL>/rest/v1/products?select=*&order=id.asc` → `200 OK`, returns 16 available products.
3. **GET products by category ID (e.g. `3` for Stationery):**
   `GET <SUPABASE_URL>/rest/v1/products?category_id=eq.3&select=*&order=id.asc` → `200 OK`, returns only Stationery items.
4. **GET products priced below ₹100 sorted ascending:**
   `GET <SUPABASE_URL>/rest/v1/products?price=lt.100&order=price.asc&select=id,name,price,quantity` → `200 OK`.
5. **Denied write test (no-op price change attempt):**
   `PATCH <SUPABASE_URL>/rest/v1/products?id=eq.3` with JSON body `{"price": 1}` → Denied (`401`/`403`, PostgreSQL permission error `42501`); subsequent `GET` confirms price remains `120`.
6. **Availability policy test (`is_available`):**
   Temporarily set `is_available = FALSE` for one product in SQL Editor, confirm `GET` omits it, then restore `is_available = TRUE`.

### Milestone Change Summary (A8)
- Added `database/permissions.sql` revoking write privileges from `anon`/`authenticated`, granting `SELECT` only, and configuring `RLS` read policies (`USING (true)` on `category`, `USING (is_available = true)` on `products`).
- Documented the Data API security model and redacted Postman test suite in `README.md`.

### Assignment 8 Verification Screenshots
![Postman GET all products](image-10.png)
![Postman GET products under 100 sorted ascending](image-11.png)
![Postman GET products filtered by category_id](image-12.png)
![Postman PATCH denied with 401 permission denied](image-13.png)
![Postman GET confirming price unchanged](image-14.png)

### Milestone Change Summary (A9)
- Installed `@supabase/supabase-js` and created `utils/supabase.ts` using `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` with non-crashing missing-config error handling.
- Moved `Category` to `src/types/category.ts` and updated `CategoryCard` to use the typed model.
- Updated `HomeScreen` (`src/app/(tabs)/index.tsx`) to fetch live categories from Supabase inside `useEffect` with cleanup, ID string normalization, and loading, error/retry, and empty states.

### Assignment 9 Verification Screenshots
![Missing .env configuration error state](image-15.png)
![Live categories fetched from Supabase on Home screen](image-16.png)

---

## Live Product Catalogue & Final Polish (Assignment 10)

CampusStore is now fully migrated to live Supabase queries with zero bundled catalogue arrays.

### Key Implementation Details
- **`src/types/product.ts`:** Defines `Product` with `id`, `name`, `image`, `category_id` (replacing local `categoryId`), `quantity`, and numeric `price`.
- **`src/app/category/[id].tsx`:**
  - Uses `useEffect` depending on `[categoryId, retryCount]` to reset stale state whenever the route changes and guard against stale async responses (`isActive`).
  - Fetches category details with `.maybeSingle()` and filtered products with `.eq('category_id', numericCategoryId)` concurrently using `Promise.all`.
  - Normalizes database IDs (`String(...)`) and prices (`Number(...)`).
  - Separates **loading**, **request/config error** (with Retry), **category not found** (invalid/unknown ID), and **valid empty category** (`ListEmptyComponent`) states.
  - Preserves a balanced two-column `FlatList` for odd product counts using a layout-only empty spacer (`isSpacer: true`) without adding fake products or inflating the header product count.
- **Removed Local Mock Files:** Deleted `src/data/categories.ts` and `src/data/products.ts`.
- **Known Limitations:** Remote product and category images load from external HTTPS URLs (Unsplash); if a device is offline or a remote host is temporarily unreachable, `CategoryCard` and `ProductCard` gracefully display an initials fallback box via `onError` instead of crashing.

### Milestone Change Summary (A10)
- Added `src/types/product.ts` (`category_id` + numeric `price`) and updated `ProductCard.tsx`.
- Migrated `src/app/category/[id].tsx` to live Supabase `Promise.all` queries (`maybeSingle` + server-side `eq`), full async state handling, and odd-count layout spacer.
- Deleted `src/data/categories.ts` and `src/data/products.ts`.
- Adjusted bottom tab bar padding in `src/app/(tabs)/_layout.tsx` and updated `README.md` for final delivery.

### Assignment 10 Verification Screenshots

![Live Stationery category with 5 products and equal-width odd-count card](image-17.png)
![Live price update in Supabase reflected in CampusStore](image-18.png)
![Invalid category ID 999999 showing Category not found](image-19.png)
![Product-specific ADD placeholder Alert](image-20.png)