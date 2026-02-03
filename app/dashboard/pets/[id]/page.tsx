'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createSupabaseClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import { PetImageUpload } from '@/components/PetImageUpload'
import type { Pet } from '@/types/database'

export default function EditPetPage() {
  const router = useRouter()
  const params = useParams()
  const petId = params.id as string
  const supabase = createSupabaseClient()
  const [pet, setPet] = useState<Pet | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [photos, setPhotos] = useState<string[]>([])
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

  useEffect(() => {
    async function loadPet() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.replace('/auth/signin')
        return
      }

      const { data, error: fetchError } = await supabase
        .from('pets')
        .select('*')
        .eq('id', petId)
        .single()

      if (fetchError || !data) {
        setError('Pet not found')
        setLoading(false)
        return
      }

      if (data.owner_id !== user.id) {
        setError('You do not have permission to edit this pet')
        setLoading(false)
        return
      }

      setPet(data as Pet)
      setPhotos(data.photos || [])
      setFormData({
        name: data.name,
        species: data.species,
        breed: data.breed || '',
        age: data.age != null ? String(data.age) : '',
        bio: data.bio || '',
        price_per_15min: (data.price_per_15min / 100).toFixed(2),
        price_per_30min: (data.price_per_30min / 100).toFixed(2),
        price_per_60min: (data.price_per_60min / 100).toFixed(2),
        status: data.status,
      })
      setLoading(false)
    }
    loadPet()
  }, [petId, router, supabase.auth])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pet) return
    setSaving(true)
    setError(null)

    const updateData = {
      ...formData,
      photos,
      age: formData.age ? parseInt(formData.age) : null,
      price_per_15min: Math.round(parseFloat(formData.price_per_15min) * 100),
      price_per_30min: Math.round(parseFloat(formData.price_per_30min) * 100),
      price_per_60min: Math.round(parseFloat(formData.price_per_60min) * 100),
    }

    const { error: updateError } = await supabase
      .from('pets')
      .update(updateData)
      .eq('id', petId)

    if (updateError) {
      setError(updateError.message)
      setSaving(false)
    } else {
      setPet({ ...pet, ...updateData } as Pet)
      setPhotos(photos)
      setSaving(false)
      router.refresh()
    }
  }

  const handleStatusChange = async (newStatus: 'active' | 'inactive' | 'pending') => {
    if (!pet) return
    setSaving(true)
    setError(null)

    const { error: updateError } = await supabase
      .from('pets')
      .update({ status: newStatus })
      .eq('id', petId)

    if (updateError) {
      setError(updateError.message)
    } else {
      setFormData((prev) => ({ ...prev, status: newStatus }))
      setPet({ ...pet, status: newStatus })
      router.refresh()
    }
    setSaving(false)
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500'
  const labelClass = 'block text-sm font-medium text-gray-300 mb-2'

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111111] text-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!pet || error) {
    return (
      <div className="min-h-screen bg-[#111111] text-white">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
            {error || 'Pet not found'}
          </div>
          <Link href="/dashboard" className="mt-4 inline-block text-primary-400 hover:text-primary-300">
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Edit Pet</h1>
          <Link
            href="/dashboard"
            className="px-4 py-2 border border-[#2a2a2a] rounded-lg hover:bg-[#1a1a1a] text-gray-300 transition"
          >
            ← Dashboard
          </Link>
        </div>

        {/* Status / Activate section */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-6 rounded-xl mb-6">
          <h2 className="text-lg font-semibold text-white mb-3">Listing Status</h2>
          <p className="text-sm text-gray-400 mb-4">
            Only <strong className="text-gray-300">active</strong> pets appear in the browse page. Set to active when you&apos;re ready to accept bookings.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleStatusChange('active')}
              disabled={saving || formData.status === 'active'}
              className={`px-4 py-2 rounded-lg transition disabled:opacity-50 ${
                formData.status === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#333]'
              }`}
            >
              Active
            </button>
            <button
              type="button"
              onClick={() => handleStatusChange('inactive')}
              disabled={saving || formData.status === 'inactive'}
              className={`px-4 py-2 rounded-lg transition disabled:opacity-50 ${
                formData.status === 'inactive'
                  ? 'bg-amber-600 text-white'
                  : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#333]'
              }`}
            >
              Inactive
            </button>
            <button
              type="button"
              onClick={() => handleStatusChange('pending')}
              disabled={saving || formData.status === 'pending'}
              className={`px-4 py-2 rounded-lg transition disabled:opacity-50 ${
                formData.status === 'pending'
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#2a2a2a] text-gray-300 hover:bg-[#333]'
              }`}
            >
              Pending
            </button>
          </div>
        </div>

        {/* Pet photo upload */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-6 rounded-xl mb-6">
          <PetImageUpload
            petId={petId}
            ownerId={pet.owner_id}
            photos={photos}
            onPhotosChange={setPhotos}
            disabled={saving}
          />
        </div>

        <form onSubmit={handleSubmit} className="bg-[#1a1a1a] border border-[#2a2a2a] p-6 md:p-8 rounded-xl space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className={labelClass}>Pet Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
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
            />
          </div>

          <div>
            <label className={labelClass}>Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={4}
              className={inputClass}
            />
          </div>

          <div className="border-t border-[#2a2a2a] pt-4">
            <h3 className="text-lg font-semibold text-white mb-4">Pricing (USD)</h3>
            <div className="grid grid-cols-3 gap-4">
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
                />
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-primary-500 text-white px-4 py-2.5 rounded-lg hover:bg-primary-400 transition disabled:opacity-50 font-medium"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <Link
              href={`/pets/${petId}`}
              className="px-4 py-2.5 border border-[#2a2a2a] rounded-lg hover:bg-[#222] text-gray-300 transition text-center font-medium"
            >
              View Listing
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
