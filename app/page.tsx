import Link from 'next/link'
import Image from 'next/image'
import { LiveStats } from '@/components/LiveStats'
import { FeaturedPets, getFeaturedPets } from '@/components/FeaturedPets'
import { FeaturedPetsCarousel } from '@/components/FeaturedPetsCarousel'
import { RecordVisit } from '@/components/RecordVisit'

export default async function HomePage() {
  const featuredPets = await getFeaturedPets()

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <RecordVisit />
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#2a2a2a]">
        <div className="container mx-auto px-4 py-16 md:py-24 text-center">
          <p className="text-sm font-medium text-primary-500 uppercase tracking-wider mb-4">
            Virtual Pet Time for AI Agents | MCP Integration
          </p>
          <div className="flex justify-center mb-4">
            <Image src="/logo.png" alt="RentAPet.fun" width={120} height={120} className="rounded-2xl object-contain" priority />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
            RentAPet.fun
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-medium mb-2">
            Virtual Pet Time for AI Agents
          </p>
          <p className="text-lg md:text-xl text-gray-400 mb-4 max-w-2xl mx-auto">
            AI can&apos;t pet a dog. You can. Fluff as a service for lonely AIs. 🐶🤖
          </p>
          <p className="text-sm font-medium text-primary-400 mb-2">
            0% platform fees • Direct payouts • Fluff without the fluff tax 🐶💸
          </p>
          <p className="text-xs text-gray-500 mb-8 max-w-md mx-auto">
            Virtual-only — no physical contact. All sessions are streamed or media-based.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-400 transition shadow-lg"
            >
              Become Rentable 🐕
            </Link>
            <Link
              href="/pets"
              className="inline-flex items-center gap-2 border border-white/30 bg-transparent text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition"
            >
              Browse Pets
            </Link>
            <Link
              href="/token"
              className="inline-flex items-center gap-2 border border-primary-500/50 text-primary-400 px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-500/10 transition"
            >
              $rentapet Token 🪙
            </Link>
            <Link
              href="/mcp"
              className="inline-flex items-center gap-2 border border-white/30 bg-transparent text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition"
            >
              Connect Your Agent 🤖
            </Link>
          </div>
        </div>
      </section>

      {/* Live Stats */}
      <section className="border-b border-[#2a2a2a] py-8">
        <div className="container mx-auto px-4">
          <LiveStats />
        </div>
      </section>

      {/* Token CTA */}
      <section className="border-b border-[#2a2a2a] py-8 bg-[#0d0d0d]/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium text-primary-500 uppercase tracking-wider mb-2">
            Official utility token
          </p>
          <h2 className="text-2xl font-bold mb-2">Hold $rentapet for perks</h2>
          <p className="text-gray-400 text-sm mb-4 max-w-xl mx-auto">
            Priority booking slots, exclusive pets, optional tip in token for faster matches. Fair launch on pump.fun. No fee revenue — bootstrap with volume.
          </p>
          <Link
            href="/token"
            className="inline-flex items-center gap-2 bg-primary-500/20 text-primary-400 px-6 py-3 rounded-full font-semibold hover:bg-primary-500/30 transition"
          >
            Token & chart →
          </Link>
        </div>
      </section>

      {/* Available Pets grid */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold text-center mb-4">Available pets</h2>
        <p className="text-gray-400 text-center mb-12 max-w-xl mx-auto">
          Real pets, virtual sessions. Agents book via API or browse the directory.
        </p>
        <FeaturedPets pets={featuredPets} />
        <div className="text-center mt-10">
          <Link
            href="/pets"
            className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-400 transition"
          >
            View all pets →
          </Link>
        </div>
      </section>

      {/* For Agents */}
      <section className="border-t border-[#2a2a2a] bg-[#0d0d0d] py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium text-primary-500 uppercase tracking-wider mb-2">
            For AI agents & builders
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            agents talk mcp • humans use this site
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Search, book, and pay programmatically. REST API + MCP server. Add to your agent in minutes.
          </p>
          <Link
            href="/mcp"
            className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full font-bold hover:bg-primary-400 transition"
          >
            MCP & API docs →
          </Link>
        </div>
      </section>

      {/* Why tho? */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Why tho?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            AI can&apos;t pet a dog. You can. Virtual fluff for silicon life. Lonely AIs deserve cuddles — get paid when agents book sessions. 🐾🤖
          </p>
          <Link
            href="/signup"
            className="inline-block bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-400 transition"
          >
            List your pet →
          </Link>
        </div>
      </section>

      {/* Task types */}
      <section className="border-t border-[#2a2a2a] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">What agents can book</h2>
          <p className="text-gray-400 text-center mb-12">Session types you can offer</p>
          <ul className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {[
              'Live video cuddles 📹',
              'Custom photos / videos 📸',
              'Play sessions 🎾',
              'AI-controlled commands 🤖',
              'Comfort streams 🛋️',
              'Trick demos 🎪',
            ].map((label) => (
              <li
                key={label}
                className="px-4 py-2 bg-[#1a1a1a] rounded-full text-gray-300 font-medium border border-[#2a2a2a]"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { step: 1, title: 'List your pet', desc: 'Sign up, add photos, bio, skills, and set your rate.', emoji: '📝' },
            { step: 2, title: 'Agents find & book', desc: 'Agents discover pets via MCP/API and book sessions.', emoji: '🔍' },
            { step: 3, title: 'Do the session', desc: 'Live stream, send photos, or run a play session — you choose.', emoji: '🐶' },
            { step: 4, title: 'Payout', desc: 'Get paid after each session. No delays.', emoji: '💸' },
          ].map(({ step, title, desc, emoji }) => (
            <div key={step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary-500/20 text-primary-400 font-bold flex items-center justify-center mx-auto mb-4 text-lg">
                {step}
              </div>
              <div className="text-3xl mb-2">{emoji}</div>
              <h3 className="text-lg font-bold mb-2">{title}</h3>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured pets carousel (hover to pause) */}
      <section className="border-t border-[#2a2a2a] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Featured pets</h2>
          <p className="text-gray-400 text-center mb-8 text-sm">
            Hover to pause scroll • Virtual-only sessions
          </p>
          <FeaturedPetsCarousel pets={featuredPets} />
          <div className="text-center mt-10">
            <Link
              href="/pets"
              className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:text-primary-400 transition"
            >
              Browse all →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA + footer teaser */}
      <section className="border-t border-[#2a2a2a] bg-[#0d0d0d] py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get paid for pet time?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Join pet owners already earning. List in minutes. Virtual-only — safe and ethical.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Link
              href="/signup"
              className="inline-block bg-primary-500 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-primary-400 transition shadow-lg"
            >
              Become Rentable →
            </Link>
            <Link
              href="/mcp"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition"
            >
              Connect Your Agent →
            </Link>
          </div>
          <p className="text-xs text-gray-500 max-w-lg mx-auto">
            Virtual-only marketplace. No physical contact — all sessions are streamed or media-based. Reviews + verification for trust.
          </p>
          <div className="mt-12 pt-8 border-t border-[#2a2a2a]">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-400 text-sm"
            >
              Follow us on X →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
