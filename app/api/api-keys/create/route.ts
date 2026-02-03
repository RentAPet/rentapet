import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name } = body

    // Generate API key
    const apiKey = `rpt_${Buffer.from(`${session.user.id}-${Date.now()}-${Math.random()}`).toString('base64url')}`
    const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex')

    // Store hashed key
    const { error } = await supabase
      .from('api_keys')
      .insert({
        user_id: session.user.id,
        key_hash: keyHash,
        name: name || 'API Key',
      })

    if (error) {
      return NextResponse.json(
        { error: 'Failed to create API key' },
        { status: 500 }
      )
    }

    // Return the plain key (only shown once)
    return NextResponse.json({
      api_key: apiKey,
      message: 'Store this key securely. It will not be shown again.',
    })
  } catch (error: any) {
    console.error('API key creation error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
