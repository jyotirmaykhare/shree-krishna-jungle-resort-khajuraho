# Shri Krishna Jungle Resort, Khajuraho

A multi-page luxury hospitality website and Supabase-backed operations console for **Shri Krishna Jungle Resort** — a heritage jungle sanctuary near the UNESCO temples of Khajuraho, Madhya Pradesh.

Built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **jsPDF**, and **Supabase (PostgreSQL + RLS + Auth)**.

---

## Features

### Public Website
- **Full-Bleed Cinematic Hero (`/`):** Hardware-accelerated seamless boomerang H.264 MP4 highlight reel with instant poster fallback and subtle auto-scroll glide.
- **Highlighted Royal Forest Statement & Inquiry Bar:** Custom interactive booking calendar popover (range highlight, past-date blocking, iOS-friendly modal) that pre-fills WhatsApp inquiries (`+91 62327 81184`).
- **Editorial Hospitality Sections:** Open architectural stats ledger, wedding/courtyard showcase, Roman-numeral accommodations preview, printed-menu dining spread with dotted leaders, horizontal festival calendar ledger, asymmetric gallery mosaic, Khajuraho travel index, and guestbook pull-quotes.
- **9 Dedicated Routes:**
  - `/` — Home
  - `/about` — Story, red-and-cream heritage architecture, service standards & expandable cancellation policy
  - `/rooms` — Filterable categories, extra bed toggle, meal plan selector (`EP`, `CP`, `MAP`, `AP`), live indicative stay estimator, printable inquiry summary & WhatsApp handoff
  - `/dining` — The Courtyard Kitchen timings + searchable, tabbed pure-vegetarian menu (`Veg`, `Bundelkhandi Specials`, `Beverages`)
  - `/gallery` — Category-filtered lazy-loaded gallery with keyboard-navigable lightbox modal
  - `/explore` — Nearby Khajuraho attractions with high-resolution local photography, distances, drive times & embedded Google Map
  - `/weddings-events` — Event showcases, venue capacity cards, decor & catering packages, and branded **PDF Quotation Generator** (`jspdf`) + WhatsApp/Email share
  - `/festivals` — New Year, Diwali, Holi, Live Music, DJ Nights & Royal Lantern Dinners with inquiry modal
  - `/contact` — Direct inquiry form, click-to-call/WhatsApp, Google Map embed & social links
- **Mobile & iPhone Polish:** Safe-area insets (`viewport-fit=cover`), `16px` mobile inputs to prevent iOS auto-zoom, scrollable mobile drawer, and responsive portrait hero framing.
- **SEO:** Route-level `<title>`, Open Graph tags, JSON-LD `Resort` structured data, and optional GA4 hook via `VITE_GA_ID`.

### Staff Admin Console (`/admin` & `/admin/login`)
Protected by **Supabase Auth** (`Password` + `Email 6-digit OTP` + `SMS`/`WhatsApp OTP` channels) and PostgreSQL Row Level Security (`public.is_staff()` via `staff_allowlist`).
- **Bookings Ledger:** Search, source/status filters (including `legacy_import`), CSV bulk import modal, inline status updates, add/edit modal & CSV export.
- **Enquiries Pipeline:** Filter room/wedding/event/festival/general leads, update `assigned_quote_inr` and status, and launch pre-filled WhatsApp replies.
- **Rooms & Packages CMS:** Full CRUD for room tariffs (`base_rate_inr`, `extra_bed_inr`, `EP`/`CP`/`MAP`/`AP`, `total_units`) and event/festival packages.
- **Dynamic Pricing Pathway:** CRUD for date-range & day-of-week `pricing_rules` (`multiplier`, `flat_add`, `override_price`, priority) with a live **Price Simulator** powered by `resolveEffectivePrice()`.
- **Quotations & Reports:** Dynamic stay/event quote builder with branded PDF download, print view & CSV exports.
- **Staff Access Manager:** View, add, enable/disable, and remove `admin` / `developer` accounts in `staff_allowlist`.

---

## Project Structure

```text
shree-krishna-jungle-resort-khajuraho/
├── DATABASE_SCHEMA.sql          # PostgreSQL tables, indexes, triggers & public.is_staff()
├── SUPABASE_SEED_AND_RLS.sql    # Row Level Security policies & idempotent seed data
├── .env.example                 # Environment variable template
├── index.html                   # Meta tags, viewport-fit=cover, fonts & poster preload
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── media/
│       ├── resort-highlight.mp4      # Seamless boomerang H.264 hero video
│       ├── resort-wide-bluehour.jpg  # Instant hero poster & fallback
│       ├── resort-courtyard-hero.jpg # Courtyard & balcony showcase
│       ├── frames/                   # Cleaned source sequence frames
│       └── explore/                  # High-res Khajuraho landmark photographs
└── src/
    ├── App.tsx                  # React Router configuration
    ├── main.tsx                 # Entry point
    ├── index.css                # Tailwind v4 design tokens & editorial utilities
    ├── vite-env.d.ts            # Vite env typings
    ├── admin/                   # Protected staff dashboard & auth
    │   ├── AdminDashboard.tsx
    │   ├── AdminOtpLogin.tsx
    │   ├── BookingsLedger.tsx
    │   ├── EnquiriesPipeline.tsx
    │   ├── PricingPathway.tsx
    │   ├── QuotesReports.tsx
    │   ├── RoomsPackagesCMS.tsx
    │   ├── StaffAccessManager.tsx
    │   └── csvUtils.ts
    ├── components/              # Shared layout & UI components
    │   ├── Amenities.tsx
    │   ├── CTA.tsx
    │   ├── CancellationModal.tsx
    │   ├── DatePickerPopover.tsx
    │   ├── Experience.tsx
    │   ├── Footer.tsx
    │   ├── Hero.tsx
    │   ├── InquiryBar.tsx
    │   ├── Layout.tsx
    │   ├── Navbar.tsx
    │   ├── PageHero.tsx
    │   ├── SEO.tsx
    │   ├── Sanctuary.tsx
    │   ├── Testimonials.tsx
    │   └── WhatsAppButton.tsx
    ├── data/                    # Structured content layer
    │   ├── dining.ts
    │   ├── events.ts
    │   ├── explore.ts
    │   ├── festivals.ts
    │   ├── gallery.ts
    │   ├── resort.ts
    │   └── rooms.ts
    ├── lib/                     # Backend client, types & pricing logic
    │   ├── adminTypes.ts
    │   ├── demoData.ts
    │   ├── pricingEngine.ts
    │   └── supabase.ts
    ├── pages/                   # Route page components
    │   ├── AboutPage.tsx
    │   ├── ContactPage.tsx
    │   ├── DiningPage.tsx
    │   ├── ExplorePage.tsx
    │   ├── FestivalsPage.tsx
    │   ├── GalleryPage.tsx
    │   ├── HomePage.tsx
    │   ├── RoomsPage.tsx
    │   └── WeddingsPage.tsx
    └── utils/
        └── pdfQuote.ts          # Branded PDF quotation generator (jsPDF)
```

---

## Local Setup

### Prerequisites
- Node.js 18+ and npm
- A Supabase project (optional — falls back to local demo mode when `.env.local` keys are omitted)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your values:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
VITE_GA_ID=
VITE_MAPS_EMBED_URL=https://www.google.com/maps?q=Shri+Krishna+Jungle+Resort+Gandhi+Chowk+By+Pass+Road+Sevagram+Khajuraho+MP+471606&output=embed
```

### 3. Database Setup (Supabase SQL Editor)
Run these scripts in order inside your Supabase SQL Editor:
1. `DATABASE_SCHEMA.sql`
2. `SUPABASE_SEED_AND_RLS.sql`

### 4. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.

### 5. Typecheck & Production Build
```bash
npm run lint
npm run build
```

---

## Contact & Property Details
- **Property:** Shri Krishna Jungle Resort, Khajuraho
- **Address:** Gandhi Chowk, By Pass Road, Sevagram, Khajuraho, Madhya Pradesh 471606
- **Phone / WhatsApp:** +91 62327 81184

---

## Author
Maintained by **Jyotirmay Khare** (`jyotirmaykhare@gmail.com`).
