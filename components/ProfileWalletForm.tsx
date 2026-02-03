'use client'

import { useState } from 'react'
import { createSupabaseClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface ProfileWalletFormProps {
  initialWallet: string
}

export function ProfileWalletForm({ initialWallet }: ProfileWalletFormProps) {
  const router = useRouter()
  const supabase = createSupabaseClient()
  const [wallet, setWallet] = useState(initialWallet)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setMessage({ type: 'error', text: 'Not signed in' })
      setSaving(false)
      return
    }
    const { error } = await supabase
      .from('profiles')
      .update({ wallet_address: wallet.trim() || null })
      .eq('id', user.id)
    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else {
      setMessage({ type: 'success', text: 'Payout wallet saved.' })
      router.refresh()
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          placeholder="e.g. 7xKX... (Solana address)"
          className="w-full px-4 py-2.5 rounded-lg bg-[#0d0d0d] border border-[#2a2a2a] text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="px-4 py-2.5 rounded-lg bg-primary-500 text-white font-medium hover:bg-primary-400 disabled:opacity-50"
      >
        {saving ? 'Saving...' : 'Save'}
      </button>
      {message && (
        <p className={`text-sm w-full ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
          {message.text}
        </p>
      )}
    </form>
  )
}
