import type { Config } from '@netlify/functions'
import Stripe from 'stripe'
import { parseCurrency, priceFor } from '../../lib/pricing.mts'

const PRODUCT_NAME = 'Trading for Beginners: The Practical Starter Guide'

export default async (req: Request) => {
  const secretKey = Netlify.env.get('STRIPE_SECRET_KEY')
  if (!secretKey) {
    console.error('STRIPE_SECRET_KEY is not configured')
    return Response.json(
      { error: 'Der Checkout ist noch nicht eingerichtet. Bitte später erneut versuchen.' },
      { status: 503 },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'Ungültige Anfrage.' }, { status: 400 })
  }

  const currency = parseCurrency((body as { currency?: unknown } | null)?.currency)
  if (!currency) {
    return Response.json({ error: 'Diese Währung wird nicht unterstützt.' }, { status: 400 })
  }

  const origin = new URL(req.url).origin
  const stripe = new Stripe(secretKey)

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: priceFor(currency),
            product_data: {
              name: PRODUCT_NAME,
              description: 'E-Book · Digitaler Download',
              // Stripe tax code: digital books, downloaded, permanent rights.
              tax_code: 'txcd_10302000',
            },
          },
        },
      ],
      success_url: `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
    })

    if (!session.url) throw new Error('Stripe returned no checkout URL')
    return Response.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout session failed', error)
    return Response.json(
      { error: 'Checkout konnte nicht gestartet werden. Bitte später erneut versuchen.' },
      { status: 502 },
    )
  }
}

export const config: Config = {
  path: '/api/create-checkout-session',
  method: 'POST',
}
