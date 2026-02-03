'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useRentapetBalance } from '@/lib/useRentapetBalance'
import { isTokenConfigured } from '@/lib/token'
import Link from 'next/link'

interface WalletConnectBadgeProps {
  /** Compact: just "Connect for X% off" / "You get X% off". Full: add balance and CTA. */
  variant?: 'compact' | 'full'
  className?: string
}

export function WalletConnectBadge({ variant = 'compact', className = '' }: WalletConnectBadgeProps) {
  const { publicKey } = useWallet()
  const { balanceFormatted, discountPercent, isLoading } = useRentapetBalance()

  if (!isTokenConfigured()) return null

  const connected = Boolean(publicKey)
  const hasDiscount = discountPercent > 0

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 flex-wrap ${className}`}>
        {connected ? (
          hasDiscount ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-500/20 text-primary-400 text-sm font-medium">
              🏷️ You get {discountPercent}% off
            </span>
          ) : (
            <span className="text-gray-500 text-sm">
              Hold $rentapet for discounts → <Link href="/token" className="text-primary-500 hover:text-primary-400">Token</Link>
            </span>
          )
        ) : (
          <div className="flex items-center gap-2">
            <WalletMultiButton className="!h-9 !rounded-lg !bg-primary-500 hover:!bg-primary-400 !text-white !text-sm !font-semibold" />
            <span className="text-gray-400 text-sm">for up to 50% off</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-4 ${className}`}>
      <h4 className="text-sm font-semibold text-white mb-2">$RENTAPET holder discount</h4>
      {connected ? (
        <>
          {isLoading ? (
            <p className="text-gray-400 text-sm">Checking balance...</p>
          ) : hasDiscount ? (
            <p className="text-primary-400 font-medium">
              You get {discountPercent}% off this booking. Balance: {balanceFormatted.toLocaleString(undefined, { maximumFractionDigits: 0 })} $rentapet
            </p>
          ) : (
            <p className="text-gray-400 text-sm">
              Hold 10k+ $rentapet for 20% off; 50k for 35%; 100k for 50%. <Link href="/token" className="text-primary-500 hover:text-primary-400">Buy token</Link>
            </p>
          )}
        </>
      ) : (
        <div className="flex items-center gap-2">
          <WalletMultiButton className="!h-9 !rounded-lg !bg-primary-500 hover:!bg-primary-400 !text-white !text-sm !font-semibold" />
          <span className="text-gray-400 text-sm">Connect wallet for holder discount</span>
        </div>
      )}
    </div>
  )
}
