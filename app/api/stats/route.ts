import { createSupabaseServerClient } from '@/lib/supabase/server'
import { createSupabaseAdmin } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient()
    const admin = createSupabaseAdmin()

    const [petsRes, keysRes, visitsRes] = await Promise.allSettled([
      supabase.from('pets').select('*', { count: 'exact', head: true }).eq('status', 'active'),
      admin.from('api_keys').select('*', { count: 'exact', head: true }),
      supabase.from('site_stats').select('value').eq('key', 'visits').maybeSingle(),
    ])

    const rentablePets = petsRes.status === 'fulfilled' ? petsRes.value.count ?? 0 : 0
    const connectedAgents = keysRes.status === 'fulfilled' ? keysRes.value.count ?? 0 : 0
    const visits =
      visitsRes.status === 'fulfilled' && visitsRes.value.data?.value != null
        ? Number(visitsRes.value.data.value)
        : 0

    return NextResponse.json({
      visits,
      connectedAgents: connectedAgents ?? 0,
      rentablePets: rentablePets ?? 0,
    })
  } catch {
    return NextResponse.json(
      { visits: 0, connectedAgents: 0, rentablePets: 0 },
      { status: 200 }
    )
  }
}
