import { createSupabaseServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Image from 'next/image'
import { formatPrice, formatDuration } from '@/lib/utils'
import { BookingForm } from '@/components/BookingForm'

export default async function PetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  const { data: pet, error } = await supabase
    .from('pets')
    .select('*, profiles(*)')
    .eq('id', id)
    .single()

  if (error || !pet) {
    redirect('/pets')
  }

  if (pet.status !== 'active') {
    redirect('/pets')
  }

  // Get reviews
  const { data: reviews } = await supabase
    .from('reviews')
    .select('*, profiles(full_name)')
    .eq('pet_id', pet.id)
    .order('created_at', { ascending: false })
    .limit(10)

  const avgRating = reviews && reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            {pet.photos && pet.photos.length > 0 ? (
              <div className="relative aspect-video w-full bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#2a2a2a]">
                <Image
                  src={pet.photos[0]}
                  alt={pet.name}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="aspect-video w-full bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] flex items-center justify-center text-6xl">
                🐾
              </div>
            )}
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-2">{pet.name}</h1>
            <p className="text-xl text-gray-400 mb-4">
              {pet.species} {pet.breed && `• ${pet.breed}`}
              {pet.age != null && ` • ${pet.age} years old`}
            </p>

            {avgRating > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{avgRating.toFixed(1)}</span>
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-gray-400">
                    ({reviews?.length} {reviews?.length === 1 ? 'review' : 'reviews'})
                  </span>
                </div>
              </div>
            )}

            {pet.bio && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">About</h2>
                <p className="text-gray-300">{pet.bio}</p>
              </div>
            )}

            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-4">Pricing (paid direct in USDC)</h2>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
                  <span>15 minutes</span>
                  <span className="font-semibold text-primary-500">{formatPrice(pet.price_per_15min)} USDC</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
                  <span>30 minutes</span>
                  <span className="font-semibold text-primary-500">{formatPrice(pet.price_per_30min)} USDC</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
                  <span>60 minutes</span>
                  <span className="font-semibold text-primary-500">{formatPrice(pet.price_per_60min)} USDC</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">0% platform fees — you pay the provider directly.</p>
            </div>

            {session && (
              <BookingForm pet={pet} />
            )}
          </div>
        </div>

      {reviews && reviews.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
          <div className="space-y-4">
            {reviews.map((review: { id: string; profiles?: { full_name: string | null }; rating: number; comment: string | null; created_at: string }) => (
              <div key={review.id} className="bg-[#1a1a1a] p-5 rounded-2xl border border-[#2a2a2a]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">
                    {review.profiles?.full_name || 'Anonymous'}
                  </span>
                  <span className="text-yellow-500">
                    {'⭐'.repeat(review.rating)}
                  </span>
                </div>
                {review.comment && (
                  <p className="text-gray-300">{review.comment}</p>
                )}
                <p className="text-sm text-gray-500 mt-2">
                  {new Date(review.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  )
}
