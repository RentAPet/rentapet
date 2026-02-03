/**
 * Seed script: floods the backend with fake data for traction demo.
 * Requires: SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL in .env.local
 * Run: yarn seed   (or: npx tsx scripts/seed.ts)
 */
import { readFileSync, existsSync } from 'fs'
import { resolve } from 'path'

// Load .env.local if it exists (no dotenv dependency)
const envPath = resolve(process.cwd(), '.env.local')
if (existsSync(envPath)) {
  const content = readFileSync(envPath, 'utf-8')
  for (const line of content.split('\n')) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match) process.env[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '')
  }
}

import { createClient } from '@supabase/supabase-js'
import crypto from 'crypto'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Add them to .env.local')
  process.exit(1)
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

// Fake data generators
const FIRST_NAMES = ['Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Ethan', 'Sophia', 'Mason', 'Isabella', 'William', 'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander', 'Abigail', 'Sebastian', 'Emily', 'Jack', 'Elizabeth', 'Owen', 'Sofia', 'Samuel', 'Avery', 'Matthew']
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee']

const PET_NAMES_DOG = ['Buddy', 'Max', 'Charlie', 'Cooper', 'Rocky', 'Bear', 'Duke', 'Tucker', 'Jack', 'Buster', 'Teddy', 'Milo', 'Oscar', 'Bruno', 'Diesel', 'Leo', 'Zeus', 'Otis', 'Bentley', 'Rex']
const PET_NAMES_CAT = ['Whiskers', 'Luna', 'Oliver', 'Bella', 'Leo', 'Chloe', 'Nala', 'Simba', 'Lucy', 'Milo', 'Shadow', 'Lily', 'Tiger', 'Cleo', 'Jasper', 'Felix', 'Mittens', 'Oreo', 'Pepper', 'Ginger']
const PET_NAMES_RABBIT = ['Thumper', 'Bugs', 'Cottontail', 'Hoppy', 'Bunny', 'Puff', 'Snowball', 'Cocoa', 'Oreo', 'Pepper', 'Dusty', 'Patches', 'Clover', 'Nugget', 'Mochi', 'Marshmallow', 'Pippin', 'Bean', 'Pickles', 'Muffin']

const DOG_BREEDS = ['Golden Retriever', 'Labrador', 'German Shepherd', 'Poodle', 'Bulldog', 'Beagle', 'Dachshund', 'Husky', 'Corgi', 'Shih Tzu', 'Chihuahua', 'Pomeranian', 'Yorkie', 'Maltese', 'Cavalier']
const CAT_BREEDS = ['Tabby', 'Persian', 'Maine Coon', 'Siamese', 'Ragdoll', 'British Shorthair', 'Bengal', 'Sphynx', 'Scottish Fold', 'Russian Blue', 'Birman', 'Abyssinian']
const RABBIT_BREEDS = ['Holland Lop', 'Mini Rex', 'Netherland Dwarf', 'Lionhead', 'Flemish Giant', 'Angora', 'Dwarf Hotot', 'Jersey Wooly']

const REVIEW_COMMENTS = [
  'Amazing session! My pet was so calm and happy.',
  'Best virtual pet rental ever. Will definitely book again!',
  'Such a sweet pet. Made my day.',
  'Incredible experience. Highly recommend!',
  'The pet was so well-behaved. 10/10',
  'My kids loved it! We will be back.',
  'So therapeutic. Really needed this today.',
  'Perfect for a quick pick-me-up. Adorable!',
  'Super fun. The pet was incredibly friendly.',
  'Could not recommend more. Worth every penny!',
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function fakeSolanaAddress(): string {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
  let s = ''
  for (let i = 0; i < 44; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}

async function main() {
  console.log('🌱 Seeding fake traction data...\n')

  const userIds: string[] = []

  // 1. Create fake users (profiles auto-created via trigger)
  const numUsers = 45
  console.log(`Creating ${numUsers} users...`)
  for (let i = 0; i < numUsers; i++) {
    const email = `seed.user.${i}.${Date.now()}@rentapet-demo.fun`
    const fullName = `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password: 'DemoPassword123!',
      email_confirm: true,
      user_metadata: { full_name: fullName },
    })
    if (error) {
      console.warn(`  User ${i + 1} failed:`, error.message)
      continue
    }
    if (data?.user?.id) userIds.push(data.user.id)
  }
  console.log(`  ✓ ${userIds.length} users created\n`)

  // 2. Update profiles: set role & wallet for owners (first ~20)
  const ownerIds = userIds.slice(0, Math.min(20, userIds.length))
  const renterIds = userIds.slice(ownerIds.length)
  for (const id of ownerIds) {
    await supabase
      .from('profiles')
      .update({
        role: 'owner',
        full_name: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
        wallet_address: fakeSolanaAddress(),
      })
      .eq('id', id)
  }

  // 3. Create pets (owned by ownerIds)
  const petIds: { id: string; owner_id: string; price_15: number; price_30: number; price_60: number }[] = []
  const speciesConfig = [
    { species: 'Dog', names: PET_NAMES_DOG, breeds: DOG_BREEDS, bios: ['Loves zoomies!', 'Very friendly.', 'Great with kids.'] },
    { species: 'Cat', names: PET_NAMES_CAT, breeds: CAT_BREEDS, bios: ['Purring expert.', 'Loves cuddles.', 'Super chill.'] },
    { species: 'Rabbit', names: PET_NAMES_RABBIT, breeds: RABBIT_BREEDS, bios: ['Binkies pro!', 'Adorable.', 'Loves treats.'] },
  ]
  const numPets = 80
  console.log(`Creating ${numPets} pets...`)
  for (let i = 0; i < numPets; i++) {
    const ownerId = pick(ownerIds)
    const config = pick(speciesConfig)
    const name = pick(config.names) + (Math.random() > 0.7 ? ` ${randInt(1, 5)}` : '')
    const price15 = pick([499, 799, 999, 1299, 1499, 1999])
    const price30 = Math.round(price15 * 1.8)
    const price60 = Math.round(price15 * 3.2)
    const { data, error } = await supabase
      .from('pets')
      .insert({
        owner_id: ownerId,
        name,
        species: config.species,
        breed: pick(config.breeds),
        age: randInt(1, 12),
        bio: pick(config.bios),
        price_per_15min: price15,
        price_per_30min: price30,
        price_per_60min: price60,
        status: 'active',
        availability_calendar: {
          monday: ['09:00-17:00'],
          tuesday: ['09:00-17:00'],
          wednesday: ['09:00-17:00'],
          thursday: ['09:00-17:00'],
          friday: ['09:00-17:00'],
          saturday: ['10:00-15:00'],
          sunday: ['10:00-15:00'],
        },
      })
      .select('id')
      .single()
    if (!error && data?.id) {
      petIds.push({ id: data.id, owner_id: ownerId, price_15: price15, price_30: price30, price_60: price60 })
    }
  }
  console.log(`  ✓ ${petIds.length} pets created\n`)

  // 4. Create bookings (completed, confirmed, pending)
  const bookingIds: { id: string; pet_id: string; renter_id: string }[] = []
  const statuses: ('completed' | 'confirmed' | 'pending')[] = [
    'completed',
    'completed',
    'completed',
    'confirmed',
    'confirmed',
    'pending',
  ]
  const durations = [15, 30, 60]
  const numBookings = 180
  console.log(`Creating ${numBookings} bookings...`)
  for (let i = 0; i < numBookings; i++) {
    const pet = pick(petIds)
    const renterId = pick(renterIds)
    const duration = pick(durations)
    const priceMap: Record<number, number> = { 15: pet.price_15, 30: pet.price_30, 60: pet.price_60 }
    const amountUsdc = priceMap[duration] ?? pet.price_15
    const scheduledAt = new Date(Date.now() - randInt(0, 30) * 24 * 60 * 60 * 1000).toISOString()
    const { data, error } = await supabase
      .from('bookings')
      .insert({
        pet_id: pet.id,
        renter_id: renterId,
        owner_id: pet.owner_id,
        duration_minutes: duration,
        scheduled_at: scheduledAt,
        status: pick(statuses),
        provider_wallet: fakeSolanaAddress(),
        amount_usdc: amountUsdc,
      })
      .select('id')
      .single()
    if (!error && data?.id) {
      bookingIds.push({ id: data.id, pet_id: pet.id, renter_id: renterId })
    }
  }
  console.log(`  ✓ ${bookingIds.length} bookings created\n`)

  // 5. Create reviews (only for completed bookings)
  const completed = bookingIds.filter(() => Math.random() > 0.4)
  const numReviews = Math.min(completed.length, 120)
  console.log(`Creating ${numReviews} reviews...`)
  let reviewsCreated = 0
  for (let i = 0; i < numReviews; i++) {
    const b = completed[i]
    if (!b) break
    const { error } = await supabase.from('reviews').insert({
      booking_id: b.id,
      pet_id: b.pet_id,
      renter_id: b.renter_id,
      rating: randInt(4, 5),
      comment: pick(REVIEW_COMMENTS),
    })
    if (!error) reviewsCreated++
  }
  console.log(`  ✓ ${reviewsCreated} reviews created\n`)

  // 6. Create API keys (connected agents)
  const numKeys = 35
  console.log(`Creating ${numKeys} API keys...`)
  for (let i = 0; i < numKeys; i++) {
    const userId = pick(userIds)
    const keyHash = crypto.createHash('sha256').update(`seed-${userId}-${i}-${Date.now()}-${Math.random()}`).digest('hex')
    const { error } = await supabase.from('api_keys').insert({
      user_id: userId,
      key_hash: keyHash,
      name: `Agent ${i + 1}`,
      last_used_at: Math.random() > 0.3 ? new Date(Date.now() - randInt(0, 48) * 60 * 60 * 1000).toISOString() : null,
    })
    if (!error) {}
  }
  console.log(`  ✓ ${numKeys} API keys created\n`)

  // 7. Set site_stats (visits - big number for traction)
  const visits = 84732
  await supabase.from('site_stats').upsert(
    { key: 'visits', value: visits, updated_at: new Date().toISOString() },
    { onConflict: 'key' }
  )
  console.log(`  ✓ site_stats.visits set to ${visits.toLocaleString()}\n`)

  console.log('✅ Done! Summary:')
  console.log(`   Users: ${userIds.length}`)
  console.log(`   Pets (active): ${petIds.length}`)
  console.log(`   Bookings: ${bookingIds.length}`)
  console.log(`   Reviews: ${reviewsCreated}`)
  console.log(`   API keys: ${numKeys}`)
  console.log(`   Site visits: ${visits.toLocaleString()}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
