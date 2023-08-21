// /pages/api/create-checkout-session.js

import { getSession } from '@auth0/nextjs-auth0';
//import { stripe } from '../../utils/stripe'; // Replace with your Stripe initialization code
import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler( req: NextApiRequest, res: NextApiResponse) {

  const user = req.body

  const session = await stripe.checkout.sessions.create({
    customer: user.app_metadata.stripe_customer_id,
    payment_method_types: ['card'],
    line_items: [
      {
        price: 'price_1NcxPIHwLkK28gsPahlT95wo', // Replace with your Stripe Price ID
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: 'https://your-app.com/success',
    cancel_url: 'https://your-app.com/cancel',
  });

  res.status(200).json({ sessionId: session.id });
}

/*
    
    const stripeCustomerId = event.user.app_metadata.stripe_customer_id
    const productId = 'price_1NcxPIHwLkK28gsPahlT95wo'

    const session = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      payment_method_types: ['card'],
      line_items: [{ price: productId, quantity: 1 }],
      mode: 'payment',
      success_url: 'https://localhost:3000/',
      cancel_url: 'https://localhost:3000/about',
    });
    
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(session)
    }
*/