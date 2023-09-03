import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { loadStripe } from '@stripe/stripe-js';
import Stripe from 'stripe';
import queryString from 'query-string';

const stripe = new Stripe('rk_test_51NOmOvHwLkK28gsPFWpd2flfcAWf9f2yvMTpB7D3m2s0rAFc21CIEPwtRS9Uz0NqfieZ5MY7xcAYgCuNCIzbzrYE004d5XPiyV', {
  apiVersion: '2022-11-15', // Specify your desired API version
});

const Checkout = () => {
    const sessionToken = 'rk_test_51NOmOvHwLkK28gsPFWpd2flfcAWf9f2yvMTpB7D3m2s0rAFc21CIEPwtRS9Uz0NqfieZ5MY7xcAYgCuNCIzbzrYE004d5XPiyV'
    const { user } = useAuth0();
    
    //const [customerId, setCustomerId] = useState(null);


    //const customerId = user?.app_metadata?.stripe_customer_id;
    //console.log(customerId)
    const priceId = 'price_1NcxPIHwLkK28gsPahlT95wo'
    const successUrl = 'http://localhost:3000/continue'
    const cancelUrl = 'http://localhost:3000/about'


    async function createCheckoutSession() {
      // Parse the URL to get state and redirect_uri
      const parsedUrl = queryString.parse(window.location.search);
      const state = parsedUrl.state;
      const customerId = parsedUrl.customerId;
      const redirectUri = parsedUrl.redirect_uri;
      // Check if the state and redirectUri exist
      if (state && redirectUri) {
        // Create the checkout session with state in the success_url
        const session = await stripe.checkout.sessions.create({
          customer: user?.app_metadata?.stripe_customer_id,
          payment_method_types: ['card'],
          line_items: [{ price: priceId, quantity: 1 }],
          mode: 'subscription',
          success_url: `${successUrl}?state=${state}`,
          cancel_url: cancelUrl,
        });

        if (session.url) {
          window.location.href = session.url; // Redirect to Stripe checkout page
        }
      } else {
        console.error('State or redirect_uri missing in URL');
        window.location.href = 'http://localhost:3000/about'
      }
    }

    // Call createCheckoutSession when the component mounts

    return (
        <div>
          {/* Render your component's content */}
          <button onClick={createCheckoutSession}>Checkout for our ECOmium Plan!</button>
        </div>
    );
};  

export default Checkout;
//http://localhost:3000/api/auth/callback