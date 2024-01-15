import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Stripe from 'stripe';
import queryString from 'query-string';
import jwt from 'jsonwebtoken'; // Import the JWT library

const MY_SECRET = 'searchecomm'//'sk_test_51NOmOvHwLkK28gsP0uS3v3RwPHCnnoXUeslusuH9McbfEkurrSTkNkyztXqZePZop5Fa2FHMSCZEGWYlCridte2Z003qjoQGu9'

/*
if (!process.env.STRIPE_API_KEY) {
  throw new Error('The STRIPE_API_KEY environment variable is not defined.');
}
*/

const stripe = new Stripe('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', { //process.env.STRIPE_API_KEY
  apiVersion: '2022-11-15',
});


const Checkout = () => {
  const priceId =  'price_1OW9R1CyDhf9UX5bTU7a4Cwx'; //'price_1OBPiAHwLkK28gsPRkvCVYWZ'; //process.env.PRICE_ID
  const successUrl = 'https://searchecomm.us.auth0.com/continue';
  const cancelUrl = 'https://www.searchecomm.com/about';

  async function createCheckoutSession() {
    // Parse the URL to get state, session_token, customer_id, and redirect_uri
    const parsedUrl = queryString.parse(window.location.search);
    //const sessionToken = parsedUrl.session_token as string;
    //const redirectUri = parsedUrl.redirect_uri;
    const recievedState = parsedUrl.state;
    const customerId = parsedUrl.customer_id as string;
    /*
    const decodedPayload = jwt.decode(sessionToken);
    console.log(decodedPayload);

    const validateIncomingToken = () => {
      if (!sessionToken) {
        console.log('No session_token found');
      }else{
        console.log(sessionToken)
      }
    
      try {
        const decoded = jwt.verify(sessionToken, MY_SECRET);
        return decoded;
      } catch (e:any) {
        console.error('Error verifying session token:', e.message);  // Log the error message for debugging
        throw 'Invalid session_token';
      }
    };
    const decodedData = validateIncomingToken()
    const generateNewToken = (data: any, state: any) => {
      const payload = {
        sub: data.sub, // Mandatory, must match incoming token's sub
        state,// Mandatory, validated by Auth0
      }
      // Even though iat and exp are not added above, they are implicitly added by the jwt library
    
      const token = jwt.sign(payload, MY_SECRET, { expiresIn: '60s' })
      return token
    }
    
    const newToken = generateNewToken(decodedData, recievedState)
    */
    // Check if the session_token, customer_id, and redirectUri exist
    if (customerId) {
        const newURI = `${successUrl}?state=${recievedState}`//&session_token=${newToken}`;      
        const session = await stripe.checkout.sessions.create({
          customer: customerId,
          payment_method_types: ['card'],
          line_items: [{ price: priceId, quantity: 1 }],
          discounts: [{
            promotion_code: 'promo_1OYyrPHwLkK28gsPBPdOtOLG', // Replace with actual promotion code ID
            
          }],
          subscription_data: {
            trial_period_days: 5,
            // Apply the discount
 
          },
          mode: 'subscription',
          success_url: newURI,
          cancel_url: cancelUrl,
        });
        

        if (session.url) {
          window.location.href = session.url; // Redirect to Stripe checkout page
        }
    }
  }

  return (
    <main className="flex flex-col items-center justify-between p-24 min-h-screen">

      <div>
        <br></br><br></br><br></br>
        <button className="center-button" onClick={createCheckoutSession}>Click Here To Checkout For Our ECOmium Plan!</button>
      </div>
    </main>
  );
};

export default Checkout;

