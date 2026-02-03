-- P2P payments: no platform fees, direct wallet-to-wallet (RentAHuman-style)
-- Bookings: add provider_wallet + amount_usdc; remove Stripe/platform fee columns.

ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS provider_wallet TEXT,
  ADD COLUMN IF NOT EXISTS amount_usdc INTEGER;

-- Backfill from owner profile and amount_paid if columns existed
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'bookings' AND column_name = 'amount_paid') THEN
    UPDATE public.bookings b
    SET
      provider_wallet = COALESCE(b.provider_wallet, (SELECT p.wallet_address FROM public.profiles p WHERE p.id = b.owner_id)),
      amount_usdc = COALESCE(b.amount_usdc, b.amount_paid)
    WHERE b.amount_usdc IS NULL OR b.provider_wallet IS NULL;
  END IF;
END $$;

ALTER TABLE public.bookings DROP COLUMN IF EXISTS payment_intent_id;
ALTER TABLE public.bookings DROP COLUMN IF EXISTS amount_paid;
ALTER TABLE public.bookings DROP COLUMN IF EXISTS platform_fee;
ALTER TABLE public.bookings DROP COLUMN IF EXISTS owner_payout;
ALTER TABLE public.bookings DROP COLUMN IF EXISTS discount_percent;
ALTER TABLE public.bookings DROP COLUMN IF EXISTS token_used;

COMMENT ON COLUMN public.bookings.provider_wallet IS 'Solana wallet address for direct USDC payment (owner payout)';
COMMENT ON COLUMN public.bookings.amount_usdc IS 'Amount to pay in USDC (cents, e.g. 1000 = $10.00)';

-- Optional: drop Stripe from profiles (cleanup)
ALTER TABLE public.profiles DROP COLUMN IF EXISTS stripe_account_id;
ALTER TABLE public.profiles DROP COLUMN IF EXISTS stripe_account_verified;
