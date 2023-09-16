import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { loadStripe } from '@stripe/stripe-js';
import Stripe from 'stripe';
import queryString from 'query-string';
import jwt, { JwtPayload } from 'jsonwebtoken'; // Import the JWT library

const stripe = new Stripe('your_stripe_public_key', {
  apiVersion: '2022-11-15',
});

const Checkout = () => {
  const { user } = useAuth0();
  const priceId = 'price_1NcxPIHwLkK28gsPahlT95wo';
  const successUrl = 'http://localhost:3000/continue';
  const cancelUrl = 'http://localhost:3000/about';

  // Handle the checkout when the button is clicked
  const handleCheckout = async () => {
    // Parse the URL to get the session token
    const parsedUrl = queryString.parse(window.location.search);
    const sessionToken = parsedUrl.session_token;
    console.log('Parsed URL:', parsedUrl); // Log the parsed URL
    console.log('Session Token:', sessionToken); // Log the session token

    // Check if the session token exists and is a string
    //if (typeof sessionToken === 'string') {
      // Decode the session token
     // const decodedToken = jwt.decode(sessionToken) as JwtPayload;

      //if (decodedToken && typeof decodedToken === 'object') {
        // Extract additional data from the decoded token
        //const customerId = decodedToken.customerId as string;
        const customerId = ''
        // Create the checkout session with customerId
        try {
          const session = await stripe.checkout.sessions.create({
            customer: customerId,
            payment_method_types: ['card'],
            line_items: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            success_url: successUrl,
            cancel_url: cancelUrl,
          });

          if (session.url) {
            window.location.href = session.url; // Redirect to Stripe checkout page
          }
        } catch (error) {
          console.log(error);
          // Handle any errors
        }
      //} else {
        //console.log('Invalid session token');
        // Handle invalid token
      //}
    //} else {
      //console.log('Session token missing or invalid in URL');
      // Handle missing or invalid token
    //}
  };

  return (
    <div>
      <br></br><br></br><br></br>
      {/* Render your component's content */}
      <button onClick={handleCheckout}>Checkout for our ECOmium Plan!</button>
    </div>
  );
};

export default Checkout;
