'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createSupabaseClient } from '@/lib/supabase/client'

export default function NewPetPage() {
  const router = useRouter()
  const supabase = createSupabaseClient()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    bio: '',
    price_per_15min: '',
    price_per_30min: '',
    price_per_60min: '',
    status: 'pending' as 'active' | 'inactive' | 'pending',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError('You must be logged in')
      setLoading(false)
      return
    }

    // Ensure profile exists (e.g. user signed up before migration or trigger didn't run)
    await supabase.from('profiles').upsert(
      {
        id: user.id,
        email: user.email ?? undefined,
        full_name: user.user_metadata?.full_name ?? undefined,
      },
      { onConflict: 'id' }
    )

    // Price in cents; DB integer max is 2,147,483,647 (~$21M). Cap at $99,999.99 to avoid overflow and typos.
    const MAX_PRICE_CENTS = 9999999 // $99,999.99
    const toCents = (val: string): number => {
      const n = Math.round(parseFloat(val || '0') * 100)
      if (!Number.isFinite(n) || n < 0) return 0
      return Math.min(n, MAX_PRICE_CENTS)
    }
    const pricePer15 = toCents(formData.price_per_15min)
    const pricePer30 = toCents(formData.price_per_30min)
    const pricePer60 = toCents(formData.price_per_60min)
    if (pricePer15 <= 0 || pricePer30 <= 0 || pricePer60 <= 0) {
      setError('Please enter a valid price (e.g. 10.00) for each session length.')
      setLoading(false)
      return
    }

    const petData = {
      ...formData,
      owner_id: user.id,
      age: formData.age ? parseInt(formData.age, 10) : null,
      price_per_15min: pricePer15,
      price_per_30min: pricePer30,
      price_per_60min: pricePer60,
      photos: [],
      availability_calendar: {},
    }

    const { data: newPet, error: insertError } = await supabase
      .from('pets')
      .insert([petData])
      .select('id')
      .single()

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
    } else {
      router.push(`/dashboard/pets/${newPet.id}`)
      router.refresh()
    }
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500'
  const labelClass = 'block text-sm font-medium text-gray-300 mb-2'

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6"
        >
          ← Dashboard
        </Link>
        <h1 className="text-3xl font-bold tracking-tight mb-2">List a New Pet</h1>
        <p className="text-gray-400 mb-8">Add your pet so agents can book sessions.</p>

        <form onSubmit={handleSubmit} className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-6 md:p-8 space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className={labelClass}>Pet name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
              placeholder="e.g. Luna"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Species *</label>
              <select
                required
                value={formData.species}
                onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                className={inputClass}
              >
                <option value="">Select...</option>
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="bird">Bird</option>
                <option value="rabbit">Rabbit</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Breed</label>
              <input
                type="text"
                value={formData.breed}
                onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                className={inputClass}
                placeholder="Optional"
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Age (years)</label>
            <input
              type="number"
              min="0"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className={inputClass}
              placeholder="Optional"
            />
          </div>

          <div>
            <label className={labelClass}>Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={4}
              className={inputClass + ' resize-y'}
              placeholder="Describe your pet — personality, what they love, etc."
            />
          </div>

          <div className="border-t border-[#2a2a2a] pt-6">
            <h3 className="text-lg font-semibold text-white mb-4">Pricing (USD)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>15 min *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.price_per_15min}
                  onChange={(e) => setFormData({ ...formData, price_per_15min: e.target.value })}
                  className={inputClass}
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className={labelClass}>30 min *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.price_per_30min}
                  onChange={(e) => setFormData({ ...formData, price_per_30min: e.target.value })}
                  className={inputClass}
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className={labelClass}>60 min *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={formData.price_per_60min}
                  onChange={(e) => setFormData({ ...formData, price_per_60min: e.target.value })}
                  className={inputClass}
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-5 py-2.5 rounded-full border border-[#2a2a2a] text-gray-300 hover:bg-[#222] hover:border-gray-500 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary-500 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-primary-400 transition disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Pet Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
