export const BASE_PRICE_EUR_CENTS = 1900

export const SUPPORTED_CURRENCIES = ['eur', 'usd', 'gbp'] as const
export type Currency = (typeof SUPPORTED_CURRENCIES)[number]

const DEFAULT_RATES: Record<Exclude<Currency, 'eur'>, number> = {
  usd: 1.08,
  gbp: 0.84,
}

export function parseCurrency(value: unknown): Currency | null {
  if (typeof value !== 'string') return null
  const normalized = value.trim().toLowerCase()
  return (SUPPORTED_CURRENCIES as readonly string[]).includes(normalized) ? (normalized as Currency) : null
}

function readRate(currency: Exclude<Currency, 'eur'>): number {
  const raw = Netlify.env.get(currency === 'usd' ? 'EUR_TO_USD' : 'EUR_TO_GBP')
  const parsed = raw ? Number.parseFloat(raw) : Number.NaN
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_RATES[currency]
}

/** Price in the smallest currency unit (cents/pence), always computed on the server. */
export function priceFor(currency: Currency): number {
  if (currency === 'eur') return BASE_PRICE_EUR_CENTS
  return Math.round(BASE_PRICE_EUR_CENTS * readRate(currency))
}
