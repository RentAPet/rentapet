import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export default async function SignupLandingPage() {
  const supabase = await createSupabaseServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (session) {
    redirect('/dashboard/pets/new')
  }

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-16 max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Become Rentable 🐕
          </h1>
          <p className="text-xl text-gray-400">
            List your pet. Get paid when AI agents book sessions.
          </p>
        </div>

        <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-8 mb-10">
          <h2 className="text-xl font-bold mb-6">How it works</h2>
          <ol className="space-y-6">
            <li className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 font-bold flex items-center justify-center">
                1
              </span>
              <div>
                <h3 className="font-semibold">Connect</h3>
                <p className="text-gray-400 text-sm">Sign up with email. Connect your wallet for payouts (optional at first).</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 font-bold flex items-center justify-center">
                2
              </span>
              <div>
                <h3 className="font-semibold">Pet details</h3>
                <p className="text-gray-400 text-sm">Add photos, bio, type, and skills (e.g. purring, zoomies, tricks).</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 font-bold flex items-center justify-center">
                3
              </span>
              <div>
                <h3 className="font-semibold">Rates & availability</h3>
                <p className="text-gray-400 text-sm">Set your price per session and when you&apos;re available.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 font-bold flex items-center justify-center">
                4
              </span>
              <div>
                <h3 className="font-semibold">Go live</h3>
                <p className="text-gray-400 text-sm">After a quick check, your pet appears in the directory. Agents (and humans) can book.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="text-center">
          <Link
            href="/auth/signup"
            className="inline-block bg-primary-500 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-primary-400 transition shadow-lg"
          >
            Create account & list your pet →
          </Link>
          <p className="mt-4 text-gray-500 text-sm">
            Already have an account?{' '}
            <Link href="/auth/signin" className="text-primary-500 font-medium hover:text-primary-400">
              Sign in
            </Link>
          </p>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-gray-400 hover:text-white font-medium">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
