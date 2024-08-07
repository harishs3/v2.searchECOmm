import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Stripe from 'stripe';
import queryString from 'query-string';
import jwt from 'jsonwebtoken'; // Import the JWT library
import Link from 'next/link';
import mongoose from 'mongoose';
import dbConnect from '@/utils/db';
import TestUser from '@/models/TestUser';

const MY_SECRET = 'searchecomm'//'sk_test_51NOmOvHwLkK28gsP0uS3v3RwPHCnnoXUeslusuH9McbfEkurrSTkNkyztXqZePZop5Fa2FHMSCZEGWYlCridte2Z003qjoQGu9'
//const priceId = process.env.PRODUCT_DB// === 'TestProduct' ? 'TestProduct' : 'Product';
//const key = process.env.PRODUCT_DB// === 'TestProduct' ? 'TestProduct' : 'Product';

/*
if (!process.env.STRIPE_API_KEY) {
  throw new Error('The STRIPE_API_KEY environment variable is not defined.');
}
*/

const stripe = new Stripe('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', {//rk_test_51Nl0a2CyDhf9UX5bYK3bTOdPe1iG6SNUZZe5XFq9RVRqwetngBX5o733b1CeFAhC7dRtfeFqEG8t4rnSFUHyZ2tR00kdEVLg36,{//' //process.env.STRIPE_API_KEY
  apiVersion: '2022-11-15',
});


const Checkout = () => {
  const priceId = "price_1PfsNSCyDhf9UX5bHxsXs97X" //'price_1OzqkMCyDhf9UX5bVroStAoI' //'price_1Oba8jCyDhf9UX5bdmXxCwA1'; //'price_1OBPiAHwLkK28gsPRkvCVYWZ'; //process.env.PRICE_ID
  const successUrl = 'https://searchecomm.us.auth0.com/continue';
  const cancelUrl = 'https://www.searchecomm.com/about';
  
  async function createCheckoutSession() {
    await dbConnect();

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
      const newURI = `${successUrl}?state=${recievedState}&plan_type=paid`;
      const session = await stripe.checkout.sessions.create({
          customer: customerId,
          payment_method_types: ['card'],
          line_items: [{ price: priceId, quantity: 1 }],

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
  async function createFreeAccount() {
    await dbConnect();
    
    
    console.log('Creating a free account...');
    const parsedUrl = queryString.parse(window.location.search);
    const recievedState = parsedUrl.state;
    const customerId = parsedUrl.customer_id as string;
    const newURI = `${successUrl}?state=${recievedState}&plan_type=free`;
    window.location.href = newURI; // Redirect to Stripe checkout page
  }

  return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
          <div className="m-4 p-6 text-center shadow-lg rounded-lg transform transition duration-300 hover:scale-105 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600">
              <h2 className="text-4xl font-bold text-white mb-2">Free</h2>
              <p className="text-lg text-white mb-4">Price: $0/month</p>
              <ul className="text-white text-left">
                  <li>✔ Basic Access</li>
                  <li>✔ List of Brands To Shop From</li>
                  <li>✔ Catalog Of Searchable Products</li>

              </ul>
              <button onClick={createFreeAccount} className="mt-4 bg-white text-gray-800 font-bold py-2 px-4 rounded">
                  Continue for Free
              </button> 
          </div>

          <div className="m-4 p-6 text-center shadow-lg rounded-lg transform transition duration-300 hover:scale-105 bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600">
              <h2 className="text-4xl font-bold text-white mb-2">ECOmium</h2>
              <p className="text-lg text-white mb-4">Price: $5.99/month</p>
              <ul className="text-white text-left">
                  <li>✔ All Free Plan Features</li>
                  <li>✔ Ingredients Filtering On Searches</li>
                  <li>✔ Ingredient Scores Based On Ingredients For Products</li>
                  <li>✔ ECOfilters On Searches</li>
                  <li>✔ Exclusive Monthly Toxin Free Lifestyle Guides</li>
                  <br></br><br></br>
                  <li><i>Taxes can apply.</i></li>

                  <li><i>First guide releasing in August 2024</i></li><br></br>

                  <li><i>5 day free trial included</i></li><br></br>
                  <li></li>The features of this plan are exclusively infoproducts and filters/data that we collect on our on and not data listed by the retailers.<li></li><br></br>

                  <br></br><li><i><Link href="/pricing" className="text-white">Click here to see our Pricing page with a full breakdown of this plan.</Link></i></li>

              </ul>

              <button onClick={createCheckoutSession} className="mt-4 bg-white text-gray-800 font-bold py-2 px-4 rounded">
                  Subscribe to ECOmium
              </button>
          </div>
      </div>
  );
};

export default Checkout;

