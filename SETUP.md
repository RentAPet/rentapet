# Setup Guide for RentAPet.fun

This guide will walk you through setting up the RentAPet.fun platform. **Domain: rentapet.fun** (not .ai).

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- A Stripe account (for payments)
- A Daily.co account (for video streaming)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Once your project is ready, go to Settings > API
3. Copy your Project URL and anon key
4. Go to Settings > Database > Connection string and copy your service role key

## Step 3: Link Supabase project (for CLI and Edge Functions)

So `supabase functions deploy` and other CLI commands use the right project without prompting:

```powershell
supabase link --project-ref YOUR_PROJECT_REF
```

Use the ref from your Project URL: `https://YOUR_PROJECT_REF.supabase.co` (e.g. if your URL is `https://fyditussodinlojvoewf.supabase.co`, the ref is `fyditussodinlojvoewf`).

## Step 4: Run Database Migrations

1. In Supabase, go to SQL Editor
2. Run these migration files in order:
   - `supabase/migrations/001_initial_schema.sql` — tables, RLS, triggers
   - `supabase/migrations/002_pet_photos_storage.sql` — storage bucket and policies for pet photos
   - `supabase/migrations/003_site_stats.sql` — site_stats table and `increment_site_stat` for visits
3. Copy and paste each file into the SQL Editor and run it

This will create all necessary tables, indexes, Row Level Security policies, and the pet-photos storage bucket.

## Step 5: Deploy Edge Function (record-visit)

1. Set the function secret in Supabase Dashboard: **Edge Functions** → **record-visit** → **Secrets** → add `SUPABASE_SERVICE_ROLE_KEY` (your project’s service role key from Settings → API).
2. Deploy from the repo root (after linking in Step 3):

```powershell
supabase functions deploy record-visit
```

## Step 6: Set Up Stripe

1. Go to [stripe.com](https://stripe.com) and create an account
2. Get your API keys from the Dashboard (use test keys for development)
3. Set up a webhook endpoint:
   - Go to Developers > Webhooks
   - Add endpoint: `https://your-domain.com/api/stripe/webhook`
   - Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - Copy the webhook signing secret

## Step 7: Set Up Daily.co

1. Go to [daily.co](https://daily.co) and create an account
2. Get your API key from the dashboard
3. Note your domain (e.g., `your-domain.daily.co`)

## Step 8: Configure Environment Variables

1. Copy `env.example` to `.env.local`:
```bash
cp env.example .env.local
```

2. Fill in all the values:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Daily.co
DAILY_API_KEY=your_daily_api_key
NEXT_PUBLIC_DAILY_DOMAIN=your-domain.daily.co

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# PumpFun / Token (for $rentapet or your meme token)
NEXT_PUBLIC_PUMPFUN_TOKEN_URL=https://pump.fun/co/YOUR_MINT_ADDRESS
NEXT_PUBLIC_RAYDIUM_SWAP_URL=
NEXT_PUBLIC_TOKEN_SYMBOL=rentapet
NEXT_PUBLIC_TWITTER_URL=
```

## Step 9: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 10: Test Everything

### Quick local test (no env required for static pages)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You can click through: Home, Browse Pets, For Agents, Tokenomics, How to Buy, About, Community (X), Terms, Privacy. No backend needed for these.

### Full flow (needs Supabase + optional Stripe/Daily)

1. **Env**: Copy `.env.example` → `.env.local` and add at least Supabase URL + anon key (and service role for server actions). Run migrations in Supabase SQL Editor (`001_initial_schema.sql`, then `002_pet_photos_storage.sql`).

2. **Auth**: Sign up at `/signup` or sign in at `/auth/signin`. Confirm you can access `/dashboard` after login.

3. **List a pet** (as owner):
   - Dashboard → Add New Pet
   - Fill details and pricing → Submit
   - On the pet edit page: upload photos, set status to **Active** when ready for bookings

4. **Browse & book** (as renter):
   - Go to **Browse** (`/pets`), open a pet
   - Choose duration and time, complete payment (Stripe test card: `4242 4242 4242 4242`)

5. **AI API**:
   - Dashboard → API Keys → Create key
   - Use the `x-api-key` header (not Bearer). Example:
     - `GET /api/ai/search-pets` with header `x-api-key: YOUR_API_KEY`
     - `POST /api/ai/book-session` with header `x-api-key: YOUR_API_KEY`
   - Base URL: `http://localhost:3000` or `https://rentapet.fun`

## Production Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- Fly.io

## Important Notes

- **Stripe Connect**: For production, you'll need to set up Stripe Connect to handle payouts to pet owners. The current implementation creates payment intents but doesn't transfer funds yet.
- **Daily.co Rooms**: Rooms are created with expiration times. Make sure to clean up old rooms periodically.
- **Image Upload**: Pet photos are uploaded via Supabase Storage (pet-photos bucket). Ensure migration `002_pet_photos_storage.sql` has been run.
- **Email Verification**: Consider adding email verification for new signups.
- **Admin Dashboard**: The admin role exists in the schema but the admin dashboard UI needs to be built.

## Troubleshooting

- **Database errors**: Make sure you ran the migration SQL
- **Auth errors**: Check that your Supabase keys are correct
- **Payment errors**: Verify Stripe keys and webhook configuration
- **Video errors**: Check Daily.co API key and domain

## Next Steps

- Implement Stripe Connect for owner payouts
- Add email notifications
- Build admin dashboard
- Add availability calendar UI
- Implement search and filters
- Add analytics
