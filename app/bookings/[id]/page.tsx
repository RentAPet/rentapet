import { createSupabaseServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { formatPrice, formatDuration } from '@/lib/utils'
import { VideoSession } from '@/components/VideoSession'
import { DirectPaymentInstructions } from '@/components/DirectPaymentInstructions'

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/auth/signin')
  }

  const { data: booking } = await supabase
    .from('bookings')
    .select(`
      *,
      pets (*)
    `)
    .eq('id', id)
    .single()

  if (!booking) {
    redirect('/dashboard')
  }

  if (booking.renter_id !== session.user.id && booking.owner_id !== session.user.id) {
    redirect('/dashboard')
  }

  const isRenter = booking.renter_id === session.user.id
  const canJoin = booking.status === 'confirmed' || booking.status === 'completed'
  const isUpcoming = new Date(booking.scheduled_at) > new Date()
  const isPending = booking.status === 'pending'
  const amountUsdc = booking.amount_usdc ?? 0
  const petName = (booking.pets as { name?: string } | null)?.name ?? 'Pet'
  const memo = `Booking #${booking.id.slice(0, 8)} for ${petName}`

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Booking Details</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#2a2a2a]">
            <h2 className="text-xl font-semibold mb-4">Session Information</h2>
            <div className="space-y-3">
              <div>
                <span className="text-gray-400">Pet:</span>
                <span className="ml-2 font-semibold">{petName}</span>
              </div>
              <div>
                <span className="text-gray-400">Duration:</span>
                <span className="ml-2 font-semibold">
                  {formatDuration(booking.duration_minutes)}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Scheduled:</span>
                <span className="ml-2 font-semibold">
                  {new Date(booking.scheduled_at).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className={`ml-2 px-2 py-1 rounded text-sm font-semibold ${
                  booking.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                  booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                  booking.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                  'bg-amber-500/20 text-amber-400'
                }`}>
                  {booking.status}
                </span>
              </div>
              {(amountUsdc > 0 || !isPending) && (
                <div>
                  <span className="text-gray-400">Amount:</span>
                  <span className="ml-2 font-semibold text-primary-400">
                    {formatPrice(amountUsdc)} USDC (direct to provider)
                  </span>
                </div>
              )}
              {isRenter && booking.status === 'completed' && (
                <div className="pt-4 border-t border-[#2a2a2a]">
                  <a
                    href={`/bookings/${booking.id}/review`}
                    className="text-primary-400 hover:text-primary-300 font-medium"
                  >
                    Write a Review →
                  </a>
                </div>
              )}
            </div>

            {isPending && isRenter && booking.provider_wallet && (
              <DirectPaymentInstructions
                bookingId={booking.id}
                providerWallet={booking.provider_wallet}
                amountUsdc={amountUsdc}
                memo={memo}
                petName={petName}
              />
            )}
          </div>

          {canJoin && booking.daily_room_url && isUpcoming && (
            <div>
              <VideoSession
                roomUrl={booking.daily_room_url}
                bookingId={booking.id}
                isRenter={isRenter}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
