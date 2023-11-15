import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import Stripe from 'stripe';
import queryString from 'query-string';
import jwt, { JwtPayload } from 'jsonwebtoken'; // Import the JWT library

const stripe = new Stripe('rk_test_51NOmOvHwLkK28gsPFWpd2flfcAWf9f2yvMTpB7D3m2s0rAFc21CIEPwtRS9Uz0NqfieZ5MY7xcAYgCuNCIzbzrYE004d5XPiyV', {
  apiVersion: '2022-11-15',
});

const Checkout = () => {
  const { user } = useAuth0();
  //const [customerId, setCustomerId] = useState(null);

  //const customerId = user?.app_metadata?.stripe_customer_id;
  //console.log(customerId)
  const priceId = 'price_1OBPiAHwLkK28gsPRkvCVYWZ'
  const successUrl = 'https://searchecomm.us.auth0.com/continue'
  const cancelUrl = 'https://www.searchecomm.com/about'


  async function createCheckoutSession() {
    // Parse the URL to get state and redirect_uri
    const parsedUrl = queryString.parse(window.location.search);
    const sessionToken = parsedUrl.session_token;
    console.log(sessionToken)
    const customerId = parsedUrl.customerId;
    const redirectUri = parsedUrl.redirect_uri;
    // Check if the state and redirectUri exist
    if (sessionToken && redirectUri) {
      const newURI = `${successUrl}?session_token=${sessionToken}`
      console.log(newURI)
      // Create the checkout session with state in the success_url
      //const validCustomerId = typeof customerId === 'string';
      //if(validCustomerId){
        const session = await stripe.checkout.sessions.create({
          customer: user?.app_metadata?.stripe_customer_id,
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
      //}

    };
  }

  return (
    <div>
      <br></br><br></br><br></br>
      {/* Render your component's content */}
      <button onClick={createCheckoutSession}>Click Here To Checkout For Our ECOmium Plan!</button>
    </div>
  );
};

export default Checkout;

//eyJpYXQiOjE2OTk3Mzg3MjEsImlzcyI6InNlYXJjaGVjb21tLnVzLmF1dGgwLmNvbSIsInN1YiI6ImF1dGgwfDY1NDlkOGYwM2E5MTI4Njk1YWQ4ZTRiMyIsImV4cCI6MTY5OTczOTYyMSwiaXAiOiIyNjA3OmZiOTE6MjJlOjE0ODQ6Njg3NzphMjAyOmNjMzU6ODU0YSIsImN1c3RvbWVySWQiOiJjdXNfT3hlM1FzcnQzNXNoMGYifQ.Ud6wPMbC9A_n1-nrDcOjY01dEIcrFTO4EU4k1uQ5RLM
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
//eyJpYXQiOjE2OTk5Mjg5NzUsImlzcyI6InNlYXJjaGVjb21tLnVzLmF1dGgwLmNvbSIsInN1YiI6ImF1dGgwfDY1NDlkOGYwM2E5MTI4Njk1YWQ4ZTRiMyIsImV4cCI6MTY5OTkyOTg3NSwiaXAiOiIyNjAwOjg4MDI6MTkwMTo1YjAwOjk4Njc6NDBhZTo1MWMwOmMyYTgiLCJjdXN0b21lcklkIjoiY3VzX094ZTNRc3J0MzVzaDBmIn0.N8-AnXAIkbHpyNzUQ-SpR09bxrTfw4Og2byi-sYWHV4
//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.

//if i remove the above segment
//eyJpYXQiOjE2OTk5Mjg5NzUsImlzcyI6InNlYXJjaGVjb21tLnVzLmF1dGgwLmNvbSIsInN1YiI6ImF1dGgwfDY1NDlkOGYwM2E5MTI4Njk1YWQ4ZTRiMyIsImV4cCI6MTY5OTkyOTg3NSwiaXAiOiIyNjAwOjg4MDI6MTkwMTo1YjAwOjk4Njc6NDBhZTo1MWMwOmMyYTgiLCJjdXN0b21lcklkIjoiY3VzX094ZTNRc3J0MzVzaDBmIn0.N8-AnXAIkbHpyNzUQ-SpR09bxrTfw4Og2byi-sYWHV4

//eyJpYXQiOjE2OTk3Mzg3MjEsImlzcyI6InNlYXJjaGVjb21tLnVzLmF1dGgwLmNvbSIsInN1YiI6ImF1dGgwfDY1NDlkOGYwM2E5MTI4Njk1YWQ4ZTRiMyIsImV4cCI6MTY5OTczOTYyMSwiaXAiOiIyNjA3OmZiOTE6MjJlOjE0ODQ6Njg3NzphMjAyOmNjMzU6ODU0YSIsImN1c3RvbWVySWQiOiJjdXNfT3hlM1FzcnQzNXNoMGYifQ.Ud6wPMbC9A_n1-nrDcOjY01dEIcrFTO4EU4k1uQ5RLM