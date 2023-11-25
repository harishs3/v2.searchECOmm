import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Stripe from 'stripe';
import queryString from 'query-string';
import jwt from 'jsonwebtoken'; // Import the JWT library

const MY_SECRET = 'searchECOmm'//'sk_test_51NOmOvHwLkK28gsP0uS3v3RwPHCnnoXUeslusuH9McbfEkurrSTkNkyztXqZePZop5Fa2FHMSCZEGWYlCridte2Z003qjoQGu9'

const stripe = new Stripe('rk_test_51NOmOvHwLkK28gsPFWpd2flfcAWf9f2yvMTpB7D3m2s0rAFc21CIEPwtRS9Uz0NqfieZ5MY7xcAYgCuNCIzbzrYE004d5XPiyV', {
  apiVersion: '2022-11-15',
});

const Checkout = () => {
  const priceId = 'price_1OBPiAHwLkK28gsPRkvCVYWZ';
  const successUrl = 'https://searchecomm.us.auth0.com/continue';
  const cancelUrl = 'https://www.searchecomm.com/about';

  async function createCheckoutSession() {
    // Parse the URL to get state, session_token, customer_id, and redirect_uri
    const parsedUrl = queryString.parse(window.location.search);
    const sessionToken = parsedUrl.session_token as string;
    const redirectUri = parsedUrl.redirect_uri;
    const recievedState = parsedUrl.state;
    const customerId = parsedUrl.customer_id as string;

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
        state: recievedState,// Mandatory, validated by Auth0
      }
      // Even though iat and exp are not added above, they are implicitly added by the jwt library
    
      const token = jwt.sign(payload, MY_SECRET, { expiresIn: '60s' })
      return token
    }

    const newToken = generateNewToken(decodedData, recievedState)
   const secondState = 'hKFo2SBQQmxGTTZvc1ZEZFlJdUFQTmo4NkVxRFZmT3l1WEFVRqFuqHJlZGlyZWN0o3RpZNkgS3duWTZ4cHgwN3pFV0loVjR6N1JOVlZLdlF3ZGlCWGGjY2lk2SB0UUpucXJQMU9rNEpoTnVLNWdHb3hJSmpTOXdMMENhWg'
    // Check if the session_token, customer_id, and redirectUri exist
    if (sessionToken && redirectUri && customerId) {
      const decodedToken = jwt.decode(sessionToken);
      if(!decodedToken){
        console.log('not decoding properly')
      }
      // Validate the decoded token (check expiration, etc.)
      // Note: You might need to adjust the validation logic based on your token structure
      //if (decodedToken) {
        const newURI = `${successUrl}?state=${recievedState}&session_token=${newToken}`;      
          const session = await stripe.checkout.sessions.create({
          customer: customerId,
          payment_method_types: ['card'],
          line_items: [{ price: priceId, quantity: 1 }],
          subscription_data: {
            trial_period_days: 5
          },
          mode: 'subscription',
          success_url: newURI,
          cancel_url: cancelUrl,
        });

        if (session.url) {
          window.location.href = session.url; // Redirect to Stripe checkout page
        }
      //} else {
      //  console.error('Invalid or expired session token');
        // Handle the case where the session token is invalid or expired
      //}
    }
  }

  return (
    <div>
      <br></br><br></br><br></br>
      <button onClick={createCheckoutSession}>Click Here To Checkout For Our ECOmium Plan!</button>
    </div>
  );
};

export default Checkout;
//eyJyZXR1cm5UbyI6Imh0dHBzOi8vd3d3LnNlYXJjaGVjb21tLmNvbSJ9
//eyJyZXR1cm5UbyI6Imh0dHBzOi8vd3d3LnNlYXJjaGVjb21tLmNvbSJ9
//https://searchecomm.us.auth0.com/continue?session_token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3MDA1MzM1NjUsImlzcyI6InNlYXJjaGVjb21tLnVzLmF1dGgwLmNvbSIsInN1YiI6ImF1dGgwfDY1NDlkOGYwM2E5MTI4Njk1YWQ4ZTRiMyIsImV4cCI6MTcwMDUzNDQ2NSwiaXAiOiIyNjAwOjg4MDI6MTkwMTo1YjAwOmI5ODk6ZDU4ODo2ZGM0OmM1NzkiLCJjdXN0b21lcklkIjoiY3VzX094ZTNRc3J0MzVzaDBmIn0.DGMI_FL18WQBeShozrDgB_IuaAJyVCF0PM9jc04BZ9Q&state=