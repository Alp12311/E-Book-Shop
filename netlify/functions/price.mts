import type { Config } from '@netlify/functions'
import { parseCurrency, priceFor } from '../../lib/pricing.mts'

export default async (req: Request) => {
  const currency = parseCurrency(new URL(req.url).searchParams.get('currency') ?? 'eur')
  if (!currency) {
    return Response.json({ error: 'Diese Währung wird nicht unterstützt.' }, { status: 400 })
  }
  return Response.json(
    { currency, amount: priceFor(currency) },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

export const config: Config = {
  path: '/api/price',
  method: 'GET',
}
