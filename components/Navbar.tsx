'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { createSupabaseClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'

export function Navbar() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createSupabaseClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-[#111111]/95 backdrop-blur">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white hover:text-primary-500 transition">
            <Image src="/logo.png" alt="RentAPet.fun" width={32} height={32} className="rounded-lg object-contain" />
            <span>RentAPet.fun</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/pets" className="text-gray-300 hover:text-white font-medium">
              Browse
            </Link>
            <Link href="/token" className="text-gray-300 hover:text-white font-medium">
              Token
            </Link>
            <Link href="/mcp" className="text-gray-400 hover:text-white text-sm">
              MCP / API
            </Link>
            {loading ? (
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            ) : user ? (
              <>
                <Link href="/dashboard" className="text-gray-300 hover:text-white font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-gray-300 hover:text-white text-sm font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/signin" className="text-gray-300 hover:text-white font-medium">
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="bg-primary-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-400 transition"
                >
                  Become Rentable
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
