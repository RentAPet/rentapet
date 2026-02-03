'use client'

import { useEffect, useState } from 'react'

type Stats = {
  visits: number
  connectedAgents: number
  rentablePets: number
}

export function LiveStats() {
  const [stats, setStats] = useState<Stats>({
    visits: 0,
    connectedAgents: 0,
    rentablePets: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.ok ? res.json() : null)
      .then((data: Stats | null) => {
        if (data) setStats(data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 w-28 bg-[#1a1a1a] rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap justify-center gap-8 md:gap-16">
      <div className="text-center">
        <p className="text-3xl md:text-4xl font-bold text-white tabular-nums">
          {stats.visits.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Site visits</p>
      </div>
      <div className="text-center">
        <p className="text-3xl md:text-4xl font-bold text-white tabular-nums">
          {stats.connectedAgents.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Agents connected</p>
      </div>
      <div className="text-center">
        <p className="text-3xl md:text-4xl font-bold text-primary-500 tabular-nums">
          {stats.rentablePets.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 uppercase tracking-wider mt-1">Rentable pets</p>
      </div>
    </div>
  )
}
