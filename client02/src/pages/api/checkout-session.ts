import type { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from '@auth0/nextjs-auth0';
import Stripe from 'stripe';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({error:'Method not allowed'}); }
  // Explicit rollout gate: configure and test verified webhooks/entitlements first.
  if (process.env.CHECKOUT_ENABLED !== 'true') return res.status(503).json({error:'Subscription checkout is being upgraded. Please try again later.'});
  const origin = process.env.APP_ORIGIN;
  if (!origin || req.headers.origin !== origin) return res.status(403).json({error:'Invalid origin'});
  try {
    const session = await getSession(req, res);
    if (!session?.user?.sub) return res.status(401).json({error:'Please sign in before subscribing.'});
    const key = process.env.STRIPE_SECRET_KEY;
    const price = process.env.STRIPE_ECOMIUM_PRICE_ID;
    if (!key || !price) return res.status(503).json({error:'Checkout is not configured.'});
    const stripe = new Stripe(key, {apiVersion:'2022-11-15'});
    const checkout = await stripe.checkout.sessions.create({
      mode:'subscription', client_reference_id:session.user.sub,
      line_items:[{price,quantity:1}],
      metadata:{auth0_sub:session.user.sub},
      subscription_data:{metadata:{auth0_sub:session.user.sub}},
      success_url:origin + '/profile', cancel_url:origin + '/checkout',
    });
    // Never grant paid access from a redirect. Signed webhook processing owns entitlements.
    return res.status(200).json({url:checkout.url});
  } catch { return res.status(500).json({error:'Unable to create checkout session.'}); }
}
