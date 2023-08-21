import { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { loadStripe } from '@stripe/stripe-js';

const Checkout = () => {
    const paymentUrl = 'https://buy.stripe.com/test_bIYbMf2bzgEN7KweUU'

    window.location.assign(paymentUrl)

};

export default Checkout;
//http://localhost:3000/api/auth/callback