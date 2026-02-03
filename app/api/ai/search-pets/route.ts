import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { validateApiKey } from '@/lib/apiAuth'

// API endpoint for AI agents to search for pets
export async function GET(request: NextRequest) {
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

    // Get query parameters
    const searchParams = request.nextUrl.searchParams
    const species = searchParams.get('species')
    const minPrice = searchParams.get('min_price')
    const maxPrice = searchParams.get('max_price')
    const limit = parseInt(searchParams.get('limit') || '10')

    // Build query
    let query = supabase
      .from('pets')
      .select('id, name, species, breed, age, bio, photos, price_per_15min, price_per_30min, price_per_60min, status')
      .eq('status', 'active')
      .limit(limit)

    if (species) {
      query = query.eq('species', species)
    }

    if (minPrice) {
      query = query.gte('price_per_15min', parseInt(minPrice) * 100)
    }

    if (maxPrice) {
      query = query.lte('price_per_15min', parseInt(maxPrice) * 100)
    }

    const { data: pets, error } = await query

    if (error) {
      return NextResponse.json(
        { error: 'Failed to fetch pets' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      pets: pets || [],
      count: pets?.length || 0,
    })
  } catch (error: any) {
    console.error('AI search error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
