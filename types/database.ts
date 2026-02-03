export type Profile = {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  role: 'owner' | 'renter' | 'admin'
  wallet_address: string | null
  created_at: string
  updated_at: string
}

export type Pet = {
  id: string
  owner_id: string
  name: string
  species: string
  breed: string | null
  age: number | null
  bio: string | null
  photos: string[]
  price_per_15min: number
  price_per_30min: number
  price_per_60min: number
  availability_calendar: Record<string, string[]>
  status: 'active' | 'inactive' | 'pending'
  created_at: string
  updated_at: string
}

export type Booking = {
  id: string
  pet_id: string
  renter_id: string
  owner_id: string
  duration_minutes: number
  scheduled_at: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'refunded'
  provider_wallet: string | null
  amount_usdc: number | null
  daily_room_id: string | null
  daily_room_url: string | null
  created_at: string
  updated_at: string
}

export type Review = {
  id: string
  booking_id: string
  pet_id: string
  renter_id: string
  rating: number
  comment: string | null
  created_at: string
}

export type ApiKey = {
  id: string
  user_id: string
  key_hash: string
  name: string | null
  last_used_at: string | null
  created_at: string
}
