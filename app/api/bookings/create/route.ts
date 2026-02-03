import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { pet_id, duration_minutes, scheduled_at } = body

    if (!pet_id || !duration_minutes || !scheduled_at) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data: pet, error: petError } = await supabase
      .from('pets')
      .select('*')
      .eq('id', pet_id)
      .single()

    if (petError || !pet) {
      return NextResponse.json({ error: 'Pet not found' }, { status: 404 })
    }

    if (pet.status !== 'active') {
      return NextResponse.json(
        { error: 'Pet is not available' },
        { status: 400 }
      )
    }

    const { data: ownerProfile } = await supabase
      .from('profiles')
      .select('wallet_address')
      .eq('id', pet.owner_id)
      .single()

    const ownerWallet = ownerProfile?.wallet_address
    if (!ownerWallet?.trim()) {
      return NextResponse.json(
        { error: 'Pet owner has not set a payout wallet. Booking unavailable until they add a Solana wallet in dashboard.' },
        { status: 400 }
      )
    }

    const priceMap: Record<number, number> = {
      15: pet.price_per_15min,
      30: pet.price_per_30min,
      60: pet.price_per_60min,
    }

    const amountUsdc = priceMap[duration_minutes]
    if (amountUsdc == null) {
      return NextResponse.json(
        { error: 'Invalid duration' },
        { status: 400 }
      )
    }

    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        pet_id,
        renter_id: session.user.id,
        owner_id: pet.owner_id,
        duration_minutes,
        scheduled_at,
        provider_wallet: ownerWallet,
        amount_usdc: amountUsdc,
        status: 'pending',
      })
      .select()
      .single()

    if (bookingError) {
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      booking_id: booking.id,
      redirect_url: `/bookings/${booking.id}`,
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    console.error('Booking creation error:', error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
