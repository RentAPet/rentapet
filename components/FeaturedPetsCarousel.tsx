'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { formatPrice } from '@/lib/utils'

type PetItem = {
  id: string
  name: string
  species: string
  breed?: string | null
  bio?: string | null
  price_per_15min: number
  photos?: string[] | null
}

export function FeaturedPetsCarousel({ pets }: { pets: PetItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (pets.length <= 3 || paused) return
    const el = scrollRef.current
    if (!el) return
    const step = 1
    const interval = setInterval(() => {
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        el.scrollBy({ left: step, behavior: 'auto' })
      }
    }, 24)
    return () => clearInterval(interval)
  }, [paused, pets.length])

  if (pets.length === 0) return null

  return (
    <div
      ref={scrollRef}
      className="flex gap-6 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 snap-x snap-mandatory"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {pets.map((pet) => (
        <Link
          key={pet.id}
          href={`/pets/${pet.id}`}
          className="flex-shrink-0 w-[280px] snap-center block bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden hover:border-primary-500/50 transition"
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
                🐾
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="font-bold text-lg text-white">{pet.name}</h3>
            <p className="text-sm text-gray-500 mb-2">
              {pet.species} {pet.breed && `• ${pet.breed}`}
            </p>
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
