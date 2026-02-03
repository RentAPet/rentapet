'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { createSupabaseClient } from '@/lib/supabase/client'

const BUCKET = 'pet-photos'
const MAX_SIZE_MB = 5
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

interface PetImageUploadProps {
  petId: string
  ownerId: string
  photos: string[]
  onPhotosChange: (urls: string[]) => void
  disabled?: boolean
}

export function PetImageUpload({
  petId,
  ownerId,
  photos,
  onPhotosChange,
  disabled = false,
}: PetImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const supabase = createSupabaseClient()

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files?.length || disabled || uploading) return

    setError(null)
    setUploading(true)

    const newUrls: string[] = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`Invalid file type: ${file.name}. Use JPEG, PNG, WebP, or GIF.`)
        setUploading(false)
        return
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`File too large: ${file.name}. Max ${MAX_SIZE_MB}MB.`)
        setUploading(false)
        return
      }
    }

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const ext = file.name.split('.').pop() || 'jpg'
        const path = `${ownerId}/${petId}/${crypto.randomUUID()}.${ext}`

        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(path, file, {
            cacheControl: '3600',
            upsert: false,
          })

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from(BUCKET)
          .getPublicUrl(path)
        newUrls.push(publicUrl)
      }
      onPhotosChange([...photos, ...newUrls])
    } catch (err: any) {
      setError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleRemove = (index: number) => {
    if (disabled) return
    const updated = photos.filter((_, i) => i !== index)
    onPhotosChange(updated)
    // Note: We don't delete from storage here to avoid breaking existing references
    // In production you might want to add a proper delete API
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">Photos</label>
      <div className="flex flex-wrap gap-2">
        {photos.map((url, i) => (
          <div
            key={i}
            className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200 group"
          >
            <Image src={url} alt={`Pet photo ${i + 1}`} fill className="object-cover" sizes="96px" />
            {!disabled && (
              <button
                type="button"
                onClick={() => handleRemove(i)}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm font-medium transition"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        {!disabled && (
          <label className="w-24 h-24 flex-shrink-0 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary-500 hover:bg-gray-50 transition">
            <input
              ref={inputRef}
              type="file"
              accept={ALLOWED_TYPES.join(',')}
              multiple
              className="hidden"
              onChange={handleFileSelect}
              disabled={uploading}
            />
            {uploading ? (
              <span className="text-sm text-gray-500">Uploading...</span>
            ) : (
              <span className="text-3xl text-gray-400">+</span>
            )}
          </label>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      <p className="text-xs text-gray-500">
        JPEG, PNG, WebP, or GIF. Max {MAX_SIZE_MB}MB per image.
      </p>
    </div>
  )
}
