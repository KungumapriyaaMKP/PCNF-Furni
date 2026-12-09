# P Chinnakannu Nadar Firm

Storefront and Admin Panel for **P Chinnakannu Nadar Firm** (Est. 1947), Sleepwell Gallery and Godrej Interio showroom at 274, WGC Road, Shanmugapuram, Thoothukudi 628002.

## Pages
- `index.html`: Home page with hero slider, heritage story, Sleepwell and Godrej Interio showcases, horizontal collection carousel, featured products, Sleep Finder teaser, Google Reviews, showroom map, and live navbar search.
- `collections.html`: Filterable catalogue with Add to Cart, Buy Now, Wishlist, search, brand filter, and price sorting.
- `about.html`: Heritage story, founder tribute, showroom timeline, core values, services, and integrated Showroom Gallery with Instagram showcase (`#gallery`).
- `sleep-finder.html`: Interactive 5-step Sleepwell mattress recommender.
- `contact.html`: Showroom hours, contact details, direct WhatsApp enquiries, Google Map, and FAQ.
- `checkout.html`: Progressive two-step delivery and payment checkout with interactive thermal receipt printer.
- `admin.html`: Admin Panel for managing Products (Add/Edit/Delete + image upload), Inventory stock levels, Orders status, and Customers. Works automatically in **Live API Mode** (with the Express + Supabase backend) or **Storefront Sync Mode** (on static hosts like Vercel and GitHub Pages).
- `privacy.html`, `terms.html`, `404.html`: Legal and fallback pages.

## Running Locally (Static Frontend)
```bash
node server.js
```
Open `http://localhost:5500` in your browser. Visit `http://localhost:5500/admin.html` for the Admin Panel (`admin@pcnf.in` / `admin123` in static mode).

## Running with Express + Supabase Backend
1. Run `db/schema.sql` in your Supabase SQL editor.
2. Copy `backend/.env.example` to `backend/.env` and fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `JWT_SECRET`.
3. Install dependencies and start the server:
```bash
cd backend
npm install
npm start
```
