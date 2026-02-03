'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export function PetsFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const update = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(searchParams.toString())
      if (value) next.set(key, value)
      else next.delete(key)
      router.push(`/pets?${next.toString()}`)
    },
    [router, searchParams]
  )

  return (
    <div className="flex flex-wrap gap-4 mb-8">
      <select
        className="px-4 py-2 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] text-white font-medium"
        value={searchParams.get('species') ?? ''}
        onChange={(e) => update('species', e.target.value)}
      >
        <option value="">All species</option>
        <option value="dog">Dog</option>
        <option value="cat">Cat</option>
        <option value="bird">Bird</option>
        <option value="rabbit">Rabbit</option>
        <option value="other">Other</option>
      </select>
      <select
        className="px-4 py-2 rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] text-white font-medium"
        value={searchParams.get('sort') ?? 'newest'}
        onChange={(e) => update('sort', e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="price_low">Price: low to high</option>
        <option value="price_high">Price: high to low</option>
      </select>
    </div>
  )
}
