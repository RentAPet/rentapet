'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { formatPrice } from '@/lib/utils'

const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'

interface DirectPaymentInstructionsProps {
  bookingId: string
  providerWallet: string
  amountUsdc: number
  memo: string
  petName: string
}

export function DirectPaymentInstructions({
  bookingId,
  providerWallet,
  amountUsdc,
  memo,
  petName,
}: DirectPaymentInstructionsProps) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const amountDollars = (amountUsdc / 100).toFixed(2)
  const solanaPayUrl = `https://pay.solanapay.com/pay/${USDC_MINT}?recipient=${encodeURIComponent(providerWallet)}&amount=${amountDollars}`

  const copy = (label: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopied(label)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleConfirmPayment = async () => {
    setConfirming(true)
    try {
      const res = await fetch(`/api/bookings/${bookingId}/confirm`, { method: 'POST' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to confirm')
      router.refresh()
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Failed to confirm')
    } finally {
      setConfirming(false)
    }
  }

  return (
    <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
      <p className="text-sm font-semibold text-primary-400 mb-2">
        Direct payment — no fees taken
      </p>
      <p className="text-gray-300 text-sm mb-4">
        Pay <strong className="text-white">{formatPrice(amountUsdc)}</strong> USDC to the provider&apos;s wallet, then confirm below.
      </p>

      <div className="space-y-3 mb-4">
        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Amount (USDC)</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a] text-primary-400 text-sm break-all">
              {amountDollars} USDC
            </code>
            <button
              type="button"
              onClick={() => copy('amount', amountDollars)}
              className="px-3 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#3a3a3a] text-sm font-medium"
            >
              {copied === 'amount' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Provider wallet</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a] text-primary-400 text-sm break-all">
              {providerWallet}
            </code>
            <button
              type="button"
              onClick={() => copy('wallet', providerWallet)}
              className="px-3 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#3a3a3a] text-sm font-medium"
            >
              {copied === 'wallet' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
        <div>
          <label className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Memo (include in transfer)</label>
          <div className="flex items-center gap-2">
            <code className="flex-1 px-3 py-2 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a] text-primary-400 text-sm break-all">
              {memo}
            </code>
            <button
              type="button"
              onClick={() => copy('memo', memo)}
              className="px-3 py-2 rounded-lg bg-[#2a2a2a] hover:bg-[#3a3a3a] text-sm font-medium"
            >
              {copied === 'memo' ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <a
          href={solanaPayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2a2a2a] hover:bg-[#3a3a3a] text-sm font-medium border border-[#3a3a3a]"
        >
          Open Solana Pay (QR / wallet)
        </a>
        <button
          type="button"
          onClick={handleConfirmPayment}
          disabled={confirming}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500 text-white hover:bg-primary-400 font-semibold disabled:opacity-50"
        >
          {confirming ? 'Confirming...' : "I've sent payment"}
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-3">
        After sending USDC on Solana, click &quot;I&apos;ve sent payment&quot; to unlock your session link. Honor system — no corporate BS.
      </p>
    </div>
  )
}
