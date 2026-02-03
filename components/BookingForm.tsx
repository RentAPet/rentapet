'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Pet } from '@/types/database'
import { formatPrice, formatDuration } from '@/lib/utils'

interface BookingFormProps {
  pet: Pet
}

export function BookingForm({ pet }: BookingFormProps) {
  const router = useRouter()
  const [duration, setDuration] = useState<15 | 30 | 60>(15)
  const [scheduledAt, setScheduledAt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const priceMap = {
    15: pet.price_per_15min,
    30: pet.price_per_30min,
    60: pet.price_per_60min,
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pet_id: pet.id,
          duration_minutes: duration,
          scheduled_at: scheduledAt,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking')
      }

      router.push(data.redirect_url || `/bookings/${data.booking_id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create booking')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-6 rounded-xl border border-[#2a2a2a] space-y-4">
      <h3 className="text-xl font-semibold mb-4 text-white">Book a Session</h3>
      <p className="text-sm text-gray-400 mb-4">
        Pay direct in USDC to the provider — 0% platform fees.
      </p>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Duration
        </label>
        <div className="grid grid-cols-3 gap-2">
          {([15, 30, 60] as const).map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => setDuration(mins)}
              className={`px-4 py-2 rounded-lg border transition ${
                duration === mins
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-[#111111] text-gray-300 border-[#2a2a2a] hover:border-[#3a3a3a]'
              }`}
            >
              {formatDuration(mins)}
              <br />
              <span className="text-xs">{formatPrice(priceMap[mins])}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Date & Time
        </label>
        <input
          type="datetime-local"
          required
          value={scheduledAt}
          onChange={(e) => setScheduledAt(e.target.value)}
          min={new Date().toISOString().slice(0, 16)}
          className="w-full px-3 py-2 border border-[#2a2a2a] rounded-lg bg-[#111111] text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
      </div>

        <div className="border-t border-[#2a2a2a] pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-white">Total (USDC)</span>
          <span className="text-2xl font-bold text-primary-500">
            {formatPrice(priceMap[duration])} <span className="text-sm font-normal text-gray-400">direct to provider</span>
          </span>
        </div>
        <button
          type="submit"
          disabled={loading || !scheduledAt}
          className="w-full bg-primary-500 text-white px-4 py-3 rounded-lg hover:bg-primary-400 transition disabled:opacity-50 font-semibold"
        >
          {loading ? 'Processing...' : 'Book Now'}
        </button>
      </div>
    </form>
  )
}
