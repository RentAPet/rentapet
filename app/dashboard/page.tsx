import { createSupabaseServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import { ProfileWalletForm } from '@/components/ProfileWalletForm'

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/auth/signin')
  }

  // Get user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single()

  // Get user's pets if owner
  const { data: pets } = profile?.role === 'owner'
    ? await supabase
        .from('pets')
        .select('*')
        .eq('owner_id', session.user.id)
        .order('created_at', { ascending: false })
    : { data: null }

  // Get user's bookings
  const { data: bookings } = await supabase
    .from('bookings')
    .select(`
      *,
      pets (*)
    `)
    .or(`renter_id.eq.${session.user.id},owner_id.eq.${session.user.id}`)
    .order('scheduled_at', { ascending: false })
    .limit(10)

  const displayName = profile?.full_name || session.user.email?.split('@')[0] || 'there'
  const petsCount = pets?.length ?? 0
  const bookingsCount = bookings?.length ?? 0

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Welcome + quick stats */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            Hey, {displayName}
          </h1>
          <p className="text-gray-400 text-lg">
            Here&apos;s what&apos;s going on with your account.
          </p>
          {(petsCount > 0 || bookingsCount > 0) && (
            <div className="flex flex-wrap gap-4 mt-6">
              {profile?.role === 'owner' && petsCount > 0 && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a]">
                  <span className="text-2xl" aria-hidden>🐕</span>
                  <div>
                    <p className="text-2xl font-bold text-white">{petsCount}</p>
                    <p className="text-sm text-gray-400">Pets listed</p>
                  </div>
                </div>
              )}
              {bookingsCount > 0 && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a]">
                  <span className="text-2xl" aria-hidden>📅</span>
                  <div>
                    <p className="text-2xl font-bold text-white">{bookingsCount}</p>
                    <p className="text-sm text-gray-400">Recent bookings</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {profile?.role === 'owner' && (
          <>
          <section className="mb-8 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <h2 className="text-lg font-semibold text-white mb-2">Payout wallet (Solana)</h2>
            <p className="text-sm text-gray-400 mb-4">Renters pay USDC directly to this wallet. Required to receive bookings.</p>
            <ProfileWalletForm initialWallet={profile.wallet_address ?? ''} />
          </section>
          <section className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-semibold text-white">My Pets</h2>
              <Link
                href="/dashboard/pets/new"
                className="inline-flex items-center gap-2 bg-primary-500 text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-400 transition"
              >
                Add pet
              </Link>
            </div>
            {pets && pets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pets.map((pet) => (
                  <Link
                    key={pet.id}
                    href={`/dashboard/pets/${pet.id}`}
                    className="group block p-5 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-primary-500/50 hover:bg-[#1f1f1f] transition"
                  >
                    <div className="flex gap-4">
                      {pet.photos?.[0] ? (
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#2a2a2a] shrink-0">
                          <Image
                            src={pet.photos[0]}
                            alt={pet.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-lg bg-[#2a2a2a] flex items-center justify-center text-2xl shrink-0">
                          🐾
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-white truncate group-hover:text-primary-400 transition">
                          {pet.name}
                        </h3>
                        <p className="text-sm text-gray-400">{pet.species}</p>
                        <p className="text-xs mt-1">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                            pet.status === 'available' ? 'bg-green-500/20 text-green-400' :
                            pet.status === 'booked' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {pet.status}
                          </span>
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#2a2a2a] bg-[#1a1a1a]/50 p-10 text-center">
                <p className="text-4xl mb-3" aria-hidden>🐶</p>
                <p className="text-gray-300 font-medium mb-1">No pets listed yet</p>
                <p className="text-gray-500 text-sm mb-5">List your first pet and start earning when agents book sessions.</p>
                <Link
                  href="/dashboard/pets/new"
                  className="inline-flex items-center gap-2 bg-primary-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-400 transition"
                >
                  List your first pet →
                </Link>
              </div>
            )}
          </section>
          </>
        )}

        <section>
          <h2 className="text-xl font-semibold text-white mb-5">Recent Bookings</h2>
          {bookings && bookings.length > 0 ? (
            <div className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#2a2a2a]">
                      <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Pet
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Date & time
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-5 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-5 py-3 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2a2a2a]">
                    {bookings.map((booking: any) => (
                      <tr key={booking.id} className="hover:bg-[#222]/50 transition">
                        <td className="px-5 py-4">
                          <span className="font-medium text-white">
                            {booking.pets?.name || 'Unknown'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-400">
                          {new Date(booking.scheduled_at).toLocaleString()}
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                            booking.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                            booking.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                            'bg-amber-500/20 text-amber-400'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm text-gray-300">
                          {booking.amount_usdc != null ? formatPrice(booking.amount_usdc) + ' USDC' : '—'}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/bookings/${booking.id}`}
                            className="text-primary-400 hover:text-primary-300 font-medium text-sm"
                          >
                            View →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#2a2a2a] bg-[#1a1a1a]/50 p-10 text-center">
              <p className="text-4xl mb-3" aria-hidden>📅</p>
              <p className="text-gray-300 font-medium mb-1">No bookings yet</p>
              <p className="text-gray-500 text-sm mb-5">
                {profile?.role === 'renter'
                  ? 'Browse pets and book a session to see your bookings here.'
                  : 'When someone books your pet, it will show up here.'}
              </p>
              {profile?.role === 'renter' ? (
                <Link
                  href="/pets"
                  className="inline-flex items-center gap-2 bg-primary-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-400 transition"
                >
                  Browse pets →
                </Link>
              ) : (
                <Link
                  href="/dashboard/pets/new"
                  className="inline-flex items-center gap-2 border border-[#2a2a2a] text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#1a1a1a] hover:border-gray-500 transition"
                >
                  List a pet
                </Link>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
