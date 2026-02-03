/**
 * $rentapet — Official utility token for RentAPet.fun
 * Fair launch on pump.fun. Replace RENTAPET_MINT with your coin's mint after launch.
 */

export const RENTAPET = {
  name: 'rentapet',
  symbol: 'rentapet',
  ticker: '$rentapet',
  /** Total supply (pump.fun standard) */
  supply: 1_000_000_000,
  /** Mint address — set after launch on pump.fun. Leave empty to disable holder checks. */
  mintAddress: process.env.NEXT_PUBLIC_RENTAPET_MINT || '',
  /** Pump.fun / Raydium link — set after launch */
  pumpFunUrl: process.env.NEXT_PUBLIC_RENTAPET_PUMP_URL || 'https://pump.fun',
  /** Dexscreener chart — set after launch for embed (e.g. https://dexscreener.com/solana/...) */
  dexscreenerUrl: process.env.NEXT_PUBLIC_RENTAPET_DEXSCREENER_URL || '',
  /** Birdeye chart (optional) */
  birdeyeUrl: process.env.NEXT_PUBLIC_RENTAPET_BIRDEYE_URL || '',
} as const

/** Holder tiers: min balance (raw token units, 6 decimals typical) → discount percent */
export const HOLDER_TIERS: { minBalance: number; discountPercent: number; label: string }[] = [
  { minBalance: 100_000_000_000, discountPercent: 50, label: '50% off' },   // 100k tokens (assuming 6 decimals)
  { minBalance:  50_000_000_000, discountPercent: 35, label: '35% off' },   // 50k
  { minBalance:  10_000_000_000, discountPercent: 20, label: '20% off' },   // 10k
]

/** Decimals for $rentapet (pump.fun uses 6) */
export const RENTAPET_DECIMALS = 6

/** Human-readable threshold for "10k tokens" display */
export const TIER_DISPLAY = [
  { minTokens: 100_000, discountPercent: 50 },
  { minTokens:  50_000, discountPercent: 35 },
  { minTokens:  10_000, discountPercent: 20 },
] as const

export function getHolderDiscountPercent(balanceRaw: number): number {
  for (const tier of HOLDER_TIERS) {
    if (balanceRaw >= tier.minBalance) return tier.discountPercent
  }
  return 0
}

export function isTokenConfigured(): boolean {
  return Boolean(RENTAPET.mintAddress)
}
