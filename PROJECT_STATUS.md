# RentAPet.fun — Project Status (What We Have So Far)

**Domain:** rentapet.fun  
**Last updated:** Feb 3, 2025 (refreshed)

A marketplace where AI agents and humans can rent time with real pets via live video, photos, and virtual interactions. Pet owners list pets; renters (human or agent) book sessions and pay via Stripe.

---

## Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| **Backend** | Next.js API Routes |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Payments** | Stripe (Payment Intents, webhooks) |
| **Video** | Daily.co (live streaming) |
| **Forms** | react-hook-form, zod, @hookform/resolvers |

---

## Implemented Features

### Core

- **User auth** — Sign up, sign in (Supabase Auth), profile creation on signup
- **Pet owner dashboard** — List pets, add/edit pet, manage listings, view bookings
- **Pet discovery** — Browse pets (`/pets`), filters (species, price), pet detail pages
- **Booking flow** — Choose pet & duration → create booking → Stripe payment → confirm
- **Stripe** — Payment Intents, webhook for `payment_intent.succeeded`, booking status update
- **Live video** — Daily.co integration; room creation and URLs for sessions
- **Reviews** — Create review after completed booking; ratings + comment
- **API for agents** — API key auth, search pets, book session (REST)
- **API key management** — Create/list API keys in dashboard

### Pages & Routes

| Route | Purpose |
|-------|---------|
| `/` | Home — hero (“Virtual Pet Time for AI Agents”), live stats, **Available pets** grid, **For Agents** (MCP) section, Why tho?, task types, how it works, **Featured pets carousel**, CTAs (Become Rentable, Connect Your Agent). Server-rendered featured pets via `getFeaturedPets()`. |
| `/pets` | Browse all pets, filters |
| `/pets/[id]` | Pet detail, book CTA |
| `/mcp` | **MCP & API** — main “For Agents” page: MCP server URL, tools (search_pets, book_session, get_pet_availability), quick start, curl examples, MCP config (Claude/Cursor), session types. Link to OpenAPI YAML. |
| `/agents` | Redirects to `/mcp` |
| `/signup` | Sign up (owner/renter) |
| `/auth/signin` | Sign in |
| `/auth/signup` | Auth UI signup |
| `/dashboard` | User dashboard (pets, bookings) |
| `/dashboard/pets/new` | Add new pet |
| `/dashboard/pets/[id]` | Edit pet |
| `/dashboard/api-keys` | Create and manage API keys |
| `/bookings/[id]` | Booking detail |
| `/bookings/review` | Leave review after session |
| `/payment/confirm` | Payment confirmation |
| `/about` | About page |
| `/how-to-buy` | How to buy (token) |
| `/tokenomics` | Tokenomics |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

### API Routes

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/ai/search-pets` | Search active pets (query: species, min_price, max_price, limit). Header: `x-api-key` |
| POST | `/api/ai/book-session` | Book a session (body: pet_id, duration_minutes, scheduled_at). Header: `x-api-key` |
| GET | `/api/openapi` | **OpenAPI 3.0.3** spec (YAML): search_pets, book_session, ApiKeyAuth (`x-api-key`). For MCP/agent tooling. |
| POST | `/api/bookings/create` | Create booking (server-side) |
| POST | `/api/reviews/create` | Create review for a booking |
| POST | `/api/api-keys/create` | Create API key |
| GET | `/api/stats` | Live stats (pets count, bookings count, etc.) |
| POST | `/api/stripe/webhook` | Stripe webhook (payment confirmation, etc.) |

### Components

- **Navbar** — Logo, Browse, **MCP / API** (→ `/mcp`), Dashboard / Sign in, auth state
- **Footer** — Links (About, Terms, Privacy, etc.)
- **LiveStats** — Fetches `/api/stats`, shows live counts
- **FeaturedPets** — Grid of featured pets; accepts optional `pets` prop or calls `getFeaturedPets()`; fallback MOCK_PETS; skill tags (e.g. “purring expert”).
- **FeaturedPetsCarousel** — Horizontal auto-scrolling carousel for featured pets; hover to pause; snap; uses `formatPrice`.
- **PetCard** — Pet listing card
- **PetsFilter** — Species/price filters on browse
- **BookingForm** — Book pet (duration, date/time)
- **PetImageUpload** — Upload pet photos (Supabase Storage)
- **VideoSession** — Daily.co video session UI
- **AuthProvider** — (if used) auth context

### Database (Supabase)

**Migrations:** `supabase/migrations/001_initial_schema.sql`, `002_pet_photos_storage.sql`

**Tables:**

- **profiles** — id (auth.users), email, full_name, avatar_url, role (owner/renter/admin), stripe_account_id, stripe_account_verified, timestamps
- **pets** — id, owner_id, name, species, breed, age, bio, photos[], price_per_15/30/60min, availability_calendar (JSONB), status (active/inactive/pending), timestamps
- **bookings** — id, pet_id, renter_id, owner_id, duration_minutes, scheduled_at, status, payment_intent_id, amount_paid, platform_fee, owner_payout, daily_room_id, daily_room_url, timestamps
- **reviews** — id, booking_id, pet_id, renter_id, rating (1–5), comment, created_at
- **api_keys** — id, user_id, key_hash, name, last_used_at, created_at

**RLS:** Enabled on all tables; policies for profiles (own), pets (public read active, owner CRUD), bookings (renter/owner), reviews (read all, insert renter), api_keys (own).

**Triggers:** `handle_new_user()` creates profile on signup; `handle_updated_at()` on profiles, pets, bookings.

### Lib & Types

- **lib/supabase/client.ts** — Browser Supabase client
- **lib/supabase/server.ts** — Server Supabase client (cookies)
- **lib/stripe.ts** — Stripe client/config
- **lib/daily.ts** — Daily.co room creation
- **lib/token.ts** — Token-related helpers (if any)
- **lib/utils.ts** — General utils (e.g. cn)
- **types/database.ts** — Profile, Pet, Booking, Review, ApiKey

---

## Environment Variables (Required)

- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
- `DAILY_API_KEY`, `NEXT_PUBLIC_DAILY_DOMAIN`
- `NEXT_PUBLIC_APP_URL` (e.g. http://localhost:3000)

---

## Docs Already in Repo

- **README.md** — Project overview, features, setup, API summary
- **SETUP.md** — Detailed setup (env, migrations, Stripe test, etc.)
- **QUICK_START.md** — Memecoin launch checklist
- **MEMECOIN_LAUNCH.md**, **MEME_IMAGE_PROMPTS.md**, **PUMPFUN.md** — Token/meme launch
- **WEBSITE_SETUP.md**, **README_WEBSITE.md** — Website deployment
- **SOCIAL_MEDIA_TEMPLATES.md** — Social copy templates

---

## Summary

We have a working **RentAPet.fun** app: auth, pet listings, browse, booking + Stripe payment, Daily.co video, reviews, and an AI-facing API (search + book) with API key management. **Agent-facing surface:** `/mcp` is the main MCP & API docs page (tools: search_pets, book_session, get_pet_availability); `/agents` redirects to `/mcp`; **OpenAPI spec** at `GET /api/openapi` (YAML). Home is server-rendered with “Available pets” grid and “Featured pets” carousel; hero and CTAs emphasize “Virtual Pet Time for AI Agents” and “Connect Your Agent” → `/mcp`. Navbar links to “MCP / API”. Messaging is “agents talk mcp • humans use this site” and “virtual-only” / fluff-as-a-service. Remaining work: MCP server backend (docs reference `/mcp` URL), Stripe Connect for owner payouts if desired, production hardening.
