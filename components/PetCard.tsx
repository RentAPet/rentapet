import Link from 'next/link'
import Image from 'next/image'
import { Pet } from '@/types/database'
import { formatPrice } from '@/lib/utils'

interface PetCardProps {
  pet: Pet
}

export function PetCard({ pet }: PetCardProps) {
  const mainPhoto = pet.photos && pet.photos.length > 0 ? pet.photos[0] : null

  return (
    <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden hover:border-[#3a3a3a] transition">
      <Link href={`/pets/${pet.id}`} className="block">
        <div className="relative aspect-video w-full bg-[#0d0d0d]">
          {mainPhoto ? (
            <Image
              src={mainPhoto}
              alt={pet.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-5xl">
              🐾
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold mb-1 text-white">{pet.name}</h3>
          <p className="text-sm text-gray-500 mb-2">
            {pet.species} {pet.breed && `• ${pet.breed}`}
          </p>
          {pet.bio && (
            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{pet.bio}</p>
          )}
          <p className="text-primary-500 font-semibold">
            Rate: {formatPrice(pet.price_per_15min)}/session (paid direct in USDC)
          </p>
        </div>
      </Link>
      <div className="px-5 pb-4">
        <Link
          href="/token"
          className="text-xs text-gray-500 hover:text-primary-500 transition"
        >
          Hold $rentapet for perks (priority, exclusive pets) →
        </Link>
      </div>
    </div>
  )
}
