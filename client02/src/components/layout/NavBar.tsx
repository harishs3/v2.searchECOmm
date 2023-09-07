'use client'
import Link from 'next/link';
import { FaHome, FaUser, FaSearch, FaSignOutAlt, FaInfoCircle, FaQuestionCircle, FaBlog, FaDollarSign, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useAuth0 } from "@auth0/auth0-react"
import { useEffect } from 'react';

const NavBar = () => {
  const { user, error, isLoading } = useUser();
  const { loginWithRedirect } = useAuth0()

/*
  const checkout = async() => {
      const accessToken = await getAccessTokenSilently();
      console.log(accessToken)
      // Send a fetch request with the access token and handle checkout creation
      
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ user }), // Send the search query in the request body
      });

      const data = await response.json();

      // Redirect the user to the Stripe checkout session URL
      window.location.href = data.checkoutUrl; // Replace with the actual property from the response

  }

  useEffect(() => {
    // Check if the user is authenticated and should trigger the checkout
    if (isAuthenticated) {
      checkout();
    }
  },[isAuthenticated])  
*/
  return (
    <nav className="p-4 bg-transparent shadow-md background-white">
      <div className="container mx-auto navbar-container flex items-center justify-between">

        <ul className="flex space-x-4">
          <li className="leftNavItem">
            <Link href="/" className="text-white flex items-center">
              <FaHome className="mr-1" />
              Home
            </Link>
          </li>
          <li className="leftNavItem">
            <Link href="/about" className="text-white flex items-center">
              <FaInfoCircle className="mr-1" />
              About
            </Link>
          </li>
          <li className="leftNavItem">
            <Link href="/faqs" className="text-white flex items-center">
              <FaQuestionCircle className="mr-1" />
              FAQs
            </Link>
          </li>
          <li className="leftNavItem">
            <Link href="/blog" className="text-white flex items-center">
              <FaBlog className="mr-1" />
              Blog
            </Link>
          </li>
        </ul>
        <div className="logo-container">
          <img src="/v3searchECOmm_logo.png" alt="searchECOmm" className="h-10 w-auto" />
        </div>
        <ul className="flex space-x-4 justify-end">
          <li className="rightNavItem">
            <Link href="/search" className="text-white flex items-center">
              <FaSearch className="mr-1" />
            </Link>
          </li>
          <li className="rightNavItem">
              <Link href="/pricing" className="text-white flex items-center">
                <FaDollarSign className="mr-1" />
                Pricing
              </Link>
          </li>
        {!isLoading && !error && user ? (
          // Show these links if the user is logged in
          <>
            <li className="rightNavItem">
              <Link href="/api/auth/logout" className="text-white flex items-center">
                <FaSignOutAlt className="mr-1" />
                Logout
              </Link>
            </li>
            <li className="rightNavItem">
              <Link href="/profile" className="text-white flex items-center">
                <FaUser className="mr-1" />
                Profile
              </Link>
            </li>
          </>
        ) : (
          // Show these links if the user is not logged in
          <>

            <li className="rightNavItem">
              <Link href="/api/auth/login" className="text-white flex items-center">
                <FaSignInAlt className="mr-1" />
                Login
              </Link>
            </li>
            <li className="rightNavItem">
              <Link href="/api/auth/login" className="text-white flex items-center">
                <FaUserPlus className="mr-1" />
                Signup
              </Link>
            </li>
          </>
        )}
      </ul>
      </div>
    </nav>
  );
};

export default NavBar;
