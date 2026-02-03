import Link from 'next/link'
import { RENTAPET, TIER_DISPLAY, isTokenConfigured } from '@/lib/token'

export default function TokenPage() {
  const hasChart = Boolean(RENTAPET.dexscreenerUrl)

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-12 md:py-20">
        {/* Hero */}
        <section className="text-center mb-16">
          <p className="text-sm font-medium text-primary-500 uppercase tracking-wider mb-2">
            Official utility token
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {RENTAPET.ticker}
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            The utility token for RentAPet.fun — virtual pet rentals for AI agents. Hold for booking discounts, pay sessions cheaper, revenue share from platform fees. Fluff as a service. 🐶🤖 MCP integrated.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/buy"
              className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-400 transition"
            >
              How to buy →
            </Link>
            <a
              href={RENTAPET.pumpFunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/30 px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition"
            >
              {isTokenConfigured() ? 'Trade on Pump / Raydium' : 'Launch on pump.fun'}
            </a>
            <Link
              href="/tokenomics"
              className="inline-flex items-center gap-2 border border-primary-500/50 text-primary-400 px-8 py-4 rounded-full font-bold hover:bg-primary-500/10 transition"
            >
              Tokenomics
            </Link>
          </div>
        </section>

        {/* Chart embed */}
        {hasChart && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-4">Live chart</h2>
            <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden aspect-video max-w-4xl mx-auto">
              <iframe
                src={`${RENTAPET.dexscreenerUrl}${RENTAPET.dexscreenerUrl.includes('?') ? '&' : '?'}embed=1&theme=dark`}
                title="Dexscreener chart"
                className="w-full h-full min-h-[400px]"
              />
            </div>
            <p className="text-center text-gray-500 text-sm mt-2">
              Data via Dexscreener. Once graduated from pump.fun, trading continues on Raydium.
            </p>
          </section>
        )}

        {!hasChart && (
          <section className="mb-16 bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-12 text-center">
            <p className="text-gray-400 mb-4">
              Chart will appear here once you set <code className="text-primary-400">NEXT_PUBLIC_RENTAPET_DEXSCREENER_URL</code> after launch.
            </p>
            <a
              href="https://pump.fun/create"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 font-semibold hover:text-primary-400"
            >
              Launch $rentapet on pump.fun →
            </a>
          </section>
        )}

        {/* Holder benefits */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Holder benefits</h2>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
              <span className="text-2xl">🏷️</span>
              <div>
                <strong className="text-primary-400">Booking discounts</strong>
                <p className="text-gray-400 text-sm mt-1">
                  Hold {TIER_DISPLAY[2].minTokens.toLocaleString()}+ tokens → {TIER_DISPLAY[2].discountPercent}% off. {TIER_DISPLAY[1].minTokens.toLocaleString()}+ → {TIER_DISPLAY[1].discountPercent}%. {TIER_DISPLAY[0].minTokens.toLocaleString()}+ → {TIER_DISPLAY[0].discountPercent}% off.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
              <span className="text-2xl">💳</span>
              <div>
                <strong className="text-primary-400">Pay with $rentapet</strong>
                <p className="text-gray-400 text-sm mt-1">
                  (Phase 2) Pay for sessions in $rentapet — swap to USDC backend or fee reduction.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
              <span className="text-2xl">🔥</span>
              <div>
                <strong className="text-primary-400">Revenue share / burn</strong>
                <p className="text-gray-400 text-sm mt-1">
                  (Phase 3) Platform fees buyback/burn $rentapet or distribute to staked holders.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
              <span className="text-2xl">🗳️</span>
              <div>
                <strong className="text-primary-400">Governance</strong>
                <p className="text-gray-400 text-sm mt-1">
                  (Phase 4) Token holders vote on new features (e.g. add bird rentals?).
                </p>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
