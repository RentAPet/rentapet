/**
 * API key validation for AI agent endpoints.
 * Keys are stored as SHA256 hashes; we hash the incoming key before lookup.
 * Uses service role to bypass RLS (no session in API key auth flow).
 */
import crypto from 'crypto'
import { createSupabaseAdmin } from '@/lib/supabase/client'

export interface ValidatedApiKey {
  user_id: string
  id: string
}

/**
 * Validates x-api-key header and returns user_id if valid.
 * Updates last_used_at on success.
 */
export async function validateApiKey(
  apiKey: string | null
): Promise<{ user_id: string; id: string } | null> {
  if (!apiKey || !apiKey.startsWith('rpt_')) return null

  const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex')
  const supabase = createSupabaseAdmin()

  const { data: keyData, error } = await supabase
    .from('api_keys')
    .select('id, user_id')
    .eq('key_hash', keyHash)
    .single()

  if (error || !keyData) return null

  // Update last_used_at (fire and forget)
  supabase
    .from('api_keys')
    .update({ last_used_at: new Date().toISOString() })
    .eq('id', keyData.id)
    .then(() => {})

  return { user_id: keyData.user_id, id: keyData.id }
}
