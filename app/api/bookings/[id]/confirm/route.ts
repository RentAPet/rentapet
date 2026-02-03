import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { createDailyRoom } from '@/lib/daily'
import { validateApiKey } from '@/lib/apiAuth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: bookingId } = await params
    const supabase = await createSupabaseServerClient()
    const { data: { session } } = await supabase.auth.getSession()
    const apiKey = request.headers.get('x-api-key')
    const keyData = await validateApiKey(apiKey)

    const userId = session?.user?.id ?? keyData?.user_id
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized (sign in or provide x-api-key)' }, { status: 401 })
    }

    const { data: booking, error: bookingError } = await supabase
      .from('bookings')
      .select('*, pets(name)')
      .eq('id', bookingId)
      .single()

    if (bookingError || !booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
    }

    const isRenter = booking.renter_id === userId
    const isOwner = booking.owner_id === userId
    if (!isRenter && !isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    if (booking.status !== 'pending') {
      return NextResponse.json(
        { error: 'Booking is already confirmed or not pending', session_url: booking.daily_room_url ?? undefined },
        { status: 400 }
      )
    }

    const scheduledDate = new Date(booking.scheduled_at)
    const dailyRoom = await createDailyRoom(bookingId, scheduledDate)

    const { error: updateError } = await supabase
      .from('bookings')
      .update({
        status: 'confirmed',
        daily_room_id: dailyRoom.id,
        daily_room_url: dailyRoom.url,
      })
      .eq('id', bookingId)

    if (updateError) {
      return NextResponse.json(
        { error: 'Failed to confirm booking' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      status: 'confirmed',
      session_url: dailyRoom.url,
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal server error'
    console.error('Confirm booking error:', error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
