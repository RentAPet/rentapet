import Link from 'next/link'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'

export type FeaturedPet = {
  id: string
  name: string
  species: string
  breed?: string | null
  bio?: string | null
  price_per_15min: number
  photos?: string[] | null
}

function skillTag(species: string): string {
  const s = species?.toLowerCase() ?? ''
  if (s.includes('dog')) return 'zoomies +12'
  if (s.includes('cat')) return 'purring expert'
  if (s.includes('rabbit')) return 'binkies pro'
  return 'fluff as a service'
}

export async function getFeaturedPets(): Promise<FeaturedPet[]> {
  try {
    const supabase = await createSupabaseServerClient()
    const { data } = await supabase
      .from('pets')
      .select('id, name, species, breed, bio, price_per_15min, photos')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(8)
    return (data ?? []) as FeaturedPet[]
  } catch {
    return []
  }
}

export async function FeaturedPets({ pets: passedPets }: { pets?: FeaturedPet[] | null } = {}) {
  const usePassed = Array.isArray(passedPets) && passedPets.length > 0
  const pets = usePassed ? passedPets : await getFeaturedPets()

  if (pets.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a]">
        <p className="text-gray-400 mb-2">No pets listed yet.</p>
        <p className="text-sm text-gray-500">Be the first to list your pet and get paid for virtual cuddles.</p>
      </div>
    )
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {pets.map((pet) => (
        <Link
          key={pet.id}
          href={`/pets/${pet.id}`}
          className="block bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden hover:border-[#3a3a3a] transition"
        >
          <div className="aspect-video bg-[#0d0d0d] relative overflow-hidden">
            {pet.photos?.[0] ? (
              <img
                src={pet.photos[0]}
                alt={pet.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-5xl">
                {pet.species?.toLowerCase().includes('cat') ? '🐱' : pet.species?.toLowerCase().includes('rabbit') ? '🐰' : '🐶'}
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="font-bold text-lg text-white">{pet.name}</h3>
            <p className="text-sm text-gray-500 mb-2">
              {pet.species} {pet.breed && `• ${pet.breed}`}
            </p>
            <p className="text-xs text-primary-500/90 mb-2">{skillTag(pet.species)}</p>
            {pet.bio && (
              <p className="text-sm text-gray-400 mb-3 line-clamp-2">{pet.bio}</p>
            )}
            <p className="text-primary-500 font-semibold">
              From {formatPrice(pet.price_per_15min)}/15min
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
