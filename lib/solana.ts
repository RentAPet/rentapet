/**
 * Server-side Solana / $RENTAPET balance check for holder discounts.
 * Uses public RPC; for production consider a dedicated RPC key.
 */
import { Connection, PublicKey } from '@solana/web3.js'
import { getAssociatedTokenAddress, getAccount } from '@solana/spl-token'
import { RENTAPET, getHolderDiscountPercent, isTokenConfigured } from '@/lib/token'

const RPC = process.env.SOLANA_RPC || process.env.NEXT_PUBLIC_SOLANA_RPC || 'https://api.mainnet-beta.solana.com'

export async function getRentapetBalanceForWallet(
  walletAddress: string
): Promise<{ balanceRaw: number; discountPercent: number }> {
  if (!isTokenConfigured()) {
    return { balanceRaw: 0, discountPercent: 0 }
  }

  try {
    const connection = new Connection(RPC)
    const mint = new PublicKey(RENTAPET.mintAddress)
    const owner = new PublicKey(walletAddress)
    const ata = await getAssociatedTokenAddress(mint, owner)
    const account = await getAccount(connection, ata)
    const balanceRaw = Number(account.amount)
    const discountPercent = getHolderDiscountPercent(balanceRaw)
    return { balanceRaw, discountPercent }
  } catch {
    // No token account or RPC error = 0 balance
    return { balanceRaw: 0, discountPercent: 0 }
  }
}
