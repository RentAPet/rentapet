-- Token utility: optional wallet link, booking discounts, pay-with-token
-- Run after 001_initial_schema.sql

-- Optional linked Solana wallet for holder checks / pay-with-token
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS wallet_address TEXT;

-- Booking: discount applied (percent 0-100) and whether paid with $RENTAPET
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS discount_percent INTEGER DEFAULT 0,
  ADD COLUMN IF NOT EXISTS token_used BOOLEAN DEFAULT false;

COMMENT ON COLUMN public.profiles.wallet_address IS 'Optional Solana wallet for $RENTAPET holder discounts and pay-with-token';
COMMENT ON COLUMN public.bookings.discount_percent IS 'Holder discount applied (0-100). Set when renter wallet holds enough $RENTAPET';
COMMENT ON COLUMN public.bookings.token_used IS 'True if booking was paid (or partially) with $RENTAPET';
