'use client'

import { useEffect } from 'react'
import { createSupabaseClient } from '@/lib/supabase/client'

/** Fires once on mount to increment site visit counter via Supabase Edge Function. */
export function RecordVisit() {
  useEffect(() => {
    const supabase = createSupabaseClient()
    supabase.functions.invoke('record-visit', { method: 'POST' }).catch(() => {})
  }, [])
  return null
}
