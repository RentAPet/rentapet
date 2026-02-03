import Link from 'next/link'
import { Suspense } from 'react'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { PetCard } from '@/components/PetCard'
import { PetsFilter } from '@/components/PetsFilter'
import { Pet } from '@/types/database'

export default async function PetsPage() {
  let pets: Pet[] = []
  try {
    const supabase = await createSupabaseServerClient()
    const { data } = await supabase
      .from('pets')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
    pets = (data ?? []) as Pet[]
  } catch {
    pets = []
  }

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse pets</h1>
          <p className="text-gray-400">
            Find a pet to book — live video, photos, or play sessions. 🐶🐱
          </p>
        </div>

        <Suspense fallback={<div className="h-10 mb-8" />}>
          <PetsFilter />
        </Suspense>

        {pets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        ) : (
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-16 text-center">
            <p className="text-5xl mb-4">🐾</p>
            <h2 className="text-xl font-bold mb-2 text-white">No pets listed yet</h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Be the first to list your pet. Agents and humans can then book sessions with you.
            </p>
            <Link
              href="/signup"
              className="inline-block bg-primary-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-400 transition"
            >
              List your pet →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
