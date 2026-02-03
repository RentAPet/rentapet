import Link from 'next/link'
import { RENTAPET } from '@/lib/token'

export default function BuyPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-2xl">
        <h1 className="text-4xl font-bold mb-2">How to buy {RENTAPET.ticker}</h1>
        <p className="text-gray-400 mb-12">
          Step-by-step: Phantom → pump.fun (early) or Raydium / Jupiter (after graduation).
        </p>

        <ol className="space-y-8">
          <li className="flex gap-4">
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center">1</span>
            <div>
              <h2 className="text-xl font-bold mb-2">Get a Phantom wallet</h2>
              <p className="text-gray-400 text-sm mb-2">
                Install Phantom (browser or mobile). Create a wallet and back up your seed phrase.
              </p>
              <a
                href="https://phantom.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 font-medium hover:text-primary-400"
              >
                phantom.app →
              </a>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center">2</span>
            <div>
              <h2 className="text-xl font-bold mb-2">Fund with SOL</h2>
              <p className="text-gray-400 text-sm">
                Buy SOL on Coinbase, Binance, or another exchange. Send 1–3 SOL to your Phantom address (extra for initial buys and gas).
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center">3</span>
            <div>
              <h2 className="text-xl font-bold mb-2">Buy early on pump.fun</h2>
              <p className="text-gray-400 text-sm mb-2">
                Go to pump.fun, connect Phantom, find $rentapet (or the pump.fun create link once live). Buy on the bonding curve.
              </p>
              <a
                href="https://pump.fun"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 font-medium hover:text-primary-400"
              >
                pump.fun →
              </a>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 text-white font-bold flex items-center justify-center">4</span>
            <div>
              <h2 className="text-xl font-bold mb-2">After graduation (Raydium)</h2>
              <p className="text-gray-400 text-sm mb-2">
                When $RENTAPET hits the graduation threshold (~$69k–$100k MC), it auto-migrates to Raydium. You can then trade on Jupiter or Raydium for perpetual liquidity.
              </p>
              <a
                href="https://jup.ag"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 font-medium hover:text-primary-400"
              >
                Jupiter (jup.ag) →
              </a>
            </div>
          </li>
        </ol>

        <div className="mt-12 p-6 bg-[#1a1a1a] rounded-xl border border-[#2a2a2a]">
          <p className="text-sm text-gray-400">
            <strong className="text-white">Pro tip:</strong> Connect the same wallet on RentAPet.fun when booking — if you hold enough $rentapet, you get automatic discounts on pet sessions.
          </p>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href="/token"
            className="text-primary-500 font-medium hover:text-primary-400"
          >
            ← Token page
          </Link>
          <Link
            href="/pets"
            className="text-primary-500 font-medium hover:text-primary-400"
          >
            Browse pets →
          </Link>
        </div>
      </div>
    </div>
  )
}
