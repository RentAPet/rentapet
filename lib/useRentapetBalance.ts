'use client'

import { useCallback, useEffect, useState } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { getAssociatedTokenAddress, getAccount } from '@solana/spl-token'
import { PublicKey } from '@solana/web3.js'
import { RENTAPET, getHolderDiscountPercent, isTokenConfigured, RENTAPET_DECIMALS } from '@/lib/token'

export interface RentapetBalanceState {
  balanceRaw: number
  balanceFormatted: number
  discountPercent: number
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useRentapetBalance(): RentapetBalanceState {
  const { connection } = useConnection()
  const { publicKey } = useWallet()
  const [balanceRaw, setBalanceRaw] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBalance = useCallback(async () => {
    if (!publicKey || !isTokenConfigured()) {
      setBalanceRaw(0)
      setError(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const mint = new PublicKey(RENTAPET.mintAddress)
      const ata = await getAssociatedTokenAddress(mint, publicKey)
      const account = await getAccount(connection, ata)
      const raw = Number(account.amount)
      setBalanceRaw(raw)
    } catch (e: unknown) {
      // No token account or RPC error = 0 balance
      setBalanceRaw(0)
      setError(e instanceof Error ? e.message : 'Failed to fetch balance')
    } finally {
      setIsLoading(false)
    }
  }, [connection, publicKey])

  useEffect(() => {
    fetchBalance()
  }, [fetchBalance])

  const balanceFormatted = balanceRaw / Math.pow(10, RENTAPET_DECIMALS)
  const discountPercent = getHolderDiscountPercent(balanceRaw)

  return {
    balanceRaw,
    balanceFormatted,
    discountPercent,
    isLoading,
    error,
    refetch: fetchBalance,
  }
}
