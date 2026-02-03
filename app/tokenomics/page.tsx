import Link from 'next/link'
import { RENTAPET, TIER_DISPLAY } from '@/lib/token'

export default function TokenomicsPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-3xl">
        <h1 className="text-4xl font-bold mb-2">Tokenomics</h1>
        <p className="text-gray-400 mb-12">
          Fair launch on pump.fun — no presale, no dev allocation. LP burned / auto at graduation.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Supply</h2>
          <div className="bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] p-6">
            <p className="text-3xl font-bold text-primary-500 mb-2">
              {RENTAPET.supply.toLocaleString()} {RENTAPET.symbol}
            </p>
            <p className="text-gray-400 text-sm">
              Standard pump.fun supply. Bonding curve start; auto-graduation to Raydium at ~$69k–$100k MC (threshold varies with volume).
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Utility</h2>
          <ul className="space-y-3 text-gray-300">
            <li>• <strong className="text-white">Phase 1:</strong> Holder discounts on bookings (20–50% by tier).</li>
            <li>• <strong className="text-white">Phase 2:</strong> Pay bookings with $rentapet (swap to USDC or fee reduction).</li>
            <li>• <strong className="text-white">Phase 3:</strong> Platform fee buyback/burn or staker distribution.</li>
            <li>• <strong className="text-white">Phase 4:</strong> Governance — vote on features (e.g. new pet types).</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Discount tiers</h2>
          <div className="space-y-2">
            {TIER_DISPLAY.map((tier) => (
              <div
                key={tier.minTokens}
                className="flex justify-between items-center p-4 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]"
              >
                <span>Hold {tier.minTokens.toLocaleString()}+ $rentapet</span>
                <span className="font-bold text-primary-500">{tier.discountPercent}% off</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Launch</h2>
          <p className="text-gray-400 mb-4">
            Launched on pump.fun — super low fees (~0.02–0.05 SOL total), bonding curve, no presale/dev allocation. When market cap hits threshold, liquidity auto-migrates to Raydium for perpetual trading.
          </p>
          <Link
            href="/buy"
            className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-400 transition"
          >
            How to buy →
          </Link>
        </section>

        <Link href="/token" className="text-primary-500 font-medium hover:text-primary-400">
          ← Back to Token
        </Link>
      </div>
    </div>
  )
}
