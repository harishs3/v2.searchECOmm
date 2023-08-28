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

    //const successUrlWithState = `${successUrl}?state=${encodeURIComponent(sessionToken)}`;

    async function createCheckoutSession () {

        // Check if the sessionToken exists and is not null
        let iD;
        //if (!customerId) {
          console.log('Customer ID missing or invalid');
          iD =  user?.app_metadata?.stripe_customer_id;
          console.log(iD)
          //return;
        //}
    
        
        // Create the checkout session with the sessionToken in the success_url
        const session = await stripe.checkout.sessions.create({
            customer: iD,
            payment_method_types: ['card'],
            line_items: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            success_url: successUrl, //`${successUrl}?session_token=${encodeURIComponent(sessionToken)}`,
            cancel_url: cancelUrl,
        });    

        if (session.url) {
          window.location.href = session.url; // Redirect to Stripe checkout page
        }    
        return session;
    }

    return (
        <div>
          {/* Render your component's content */}
          <button onClick={createCheckoutSession}>Checkout for our ECOmium Plan!</button>
        </div>
    );
};  

export default Checkout;
//http://localhost:3000/api/auth/callback