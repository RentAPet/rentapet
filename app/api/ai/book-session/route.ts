import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { validateApiKey } from '@/lib/apiAuth'

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get('x-api-key')
    const keyData = await validateApiKey(apiKey)
    if (!keyData) {
      return NextResponse.json(
        { error: apiKey ? 'Invalid API key' : 'API key required. Include x-api-key header.' },
        { status: 401 }
      )
    }

    const supabase = await createSupabaseServerClient()
    const body = await request.json()
    const { pet_id, duration_minutes, scheduled_at } = body

    if (!pet_id || !duration_minutes || !scheduled_at) {
      return NextResponse.json(
        { error: 'Missing required fields: pet_id, duration_minutes, scheduled_at' },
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

    const providerWallet = ownerProfile?.wallet_address
    if (!providerWallet?.trim()) {
      return NextResponse.json(
        { error: 'Pet owner has not set a payout wallet' },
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
        { error: 'Invalid duration. Must be 15, 30, or 60' },
        { status: 400 }
      )
    }

    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        pet_id,
        renter_id: keyData.user_id,
        owner_id: pet.owner_id,
        duration_minutes,
        scheduled_at,
        provider_wallet: providerWallet,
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

    const petName = pet.name ?? 'Pet'
    const memo = `Booking #${booking.id.slice(0, 8)} for ${petName}`

    return NextResponse.json({
      booking_id: booking.id,
      provider_wallet: providerWallet,
      amount_usdc: amountUsdc,
      amount_usdc_dollars: amountUsdc / 100,
      memo,
      session_url: null,
      message: 'Send USDC (Solana) to provider_wallet with this memo. Then POST /api/bookings/[id]/confirm to get session_url.',
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    console.error('AI booking error:', error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
