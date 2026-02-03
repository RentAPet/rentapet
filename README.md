# RentAPet.fun - Virtual Pet Rental Marketplace

**Domain: rentapet.fun** (not .ai). A marketplace platform where AI agents and humans can rent time with real pets via live video sessions, photos, and virtual interactions.

## Features

- 🐾 Pet owner dashboard for listing pets
- 📅 Booking system with calendar integration
- 💳 Stripe Connect for marketplace payments
- 🎥 Live video streaming via Daily.co
- 🤖 API endpoints for AI agent integration
- ⭐ Reviews and ratings system
- 🔒 Secure authentication and safety features

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Payments**: Stripe Connect
- **Video**: Daily.co

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (create `.env.local`):
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
DAILY_API_KEY=your_daily_api_key
NEXT_PUBLIC_DAILY_DOMAIN=your_daily_domain
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to test everything

- **Quick test (no env)**: `npm run dev` → open http://localhost:3000 and click through Home, Browse Pets, For Agents, Tokenomics, How to Buy, About, Community (X), Terms, Privacy.
- **Full flow** (auth, list pet, book, API): see **SETUP.md** Step 8 (env, Supabase migrations, signup, dashboard, API keys, Stripe test card).

## Database Setup

Run the SQL migrations in `supabase/migrations/` to set up your database schema.

## Project Structure

```
├── app/              # Next.js app directory
├── components/       # React components
├── lib/             # Utilities and configurations
├── types/           # TypeScript types
├── supabase/        # Database migrations
└── public/          # Static assets
```

## Features Implemented

### Core Features
- ✅ User authentication (sign up, sign in)
- ✅ Pet owner dashboard (list and manage pets)
- ✅ Pet discovery and browsing
- ✅ Booking system with calendar
- ✅ Stripe payment integration
- ✅ Live video streaming via Daily.co
- ✅ Reviews and ratings
- ✅ API endpoints for AI agents
- ✅ API key management

### AI Integration
- `/api/ai/search-pets` - Search available pets
- `/api/ai/book-session` - Book sessions programmatically
- API key authentication system

### Payment Flow
1. User selects pet and duration
2. Creates booking with pending status
3. Stripe Payment Intent created
4. User completes payment
5. Webhook confirms payment
6. Booking status updated to confirmed
7. Video room available at scheduled time

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── ai/           # AI agent endpoints
│   │   ├── bookings/     # Booking management
│   │   ├── stripe/       # Stripe webhooks
│   │   └── ...
│   ├── auth/             # Authentication pages
│   ├── dashboard/        # User dashboard
│   ├── pets/             # Pet browsing
│   └── bookings/          # Booking management
├── components/            # React components
├── lib/                   # Utilities and configs
│   ├── supabase/         # Supabase clients
│   ├── stripe.ts         # Stripe configuration
│   └── daily.ts          # Daily.co integration
├── supabase/              # Database migrations
└── types/                 # TypeScript types
```

## Environment Variables

See `.env.example` for all required environment variables.

## Database Schema

The database includes:
- `profiles` - User profiles with roles
- `pets` - Pet listings
- `bookings` - Booking records
- `reviews` - Reviews and ratings
- `api_keys` - API keys for AI agents

All tables have Row Level Security (RLS) enabled for data protection.

## API Documentation

### For AI Agents

**Search Pets**
```bash
GET /api/ai/search-pets?species=dog&limit=10
Headers: x-api-key: your_api_key
```

**Book Session**
```bash
POST /api/ai/book-session
Headers: x-api-key: your_api_key
Body: {
  "pet_id": "uuid",
  "duration_minutes": 15,
  "scheduled_at": "2024-01-01T10:00:00Z"
}
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

See `SETUP.md` for detailed deployment instructions.

## License

MIT
