'use client'
import Link from 'next/link';
import { FaEnvelope, FaTimes, FaBars, FaStrikethrough, FaComment, FaPhone , FaCommentDots,  FaHome, FaUser, FaSearch, FaSignOutAlt, FaInfoCircle, FaQuestionCircle, FaBlog, FaDollarSign, FaSignInAlt, FaUserPlus, FaCartArrowDown } from 'react-icons/fa';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useAuth0 } from "@auth0/auth0-react"
import { useEffect, useState } from 'react';

const NavBar = () => {
  const { user, error, isLoading } = useUser();
  const [isAboutHovered, setIsAboutHovered] = useState(false);
  const [isContactHovered, setIsContactHovered] = useState(false); // Add this line

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  return (
    <div className="navbar">
      <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex items-center justify-between navbar-container">

          {/* Hamburger Menu Icon for Mobile */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu}>
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          <ul className={`absolute inset-x-0 top-0 p-8 bg-white flex-col space-y-4 items-center justify-center md:space-y-0 md:flex md:relative md:flex-row md:space-x-4 md:p-0 ${isMobileMenuOpen ? 'flex' : 'hidden'}`}>
          <li className="leftNavItem">
            <Link href="/" className="flex items-center text-black">
              <FaHome className="mr-1" />
              Home
            </Link>
          </li>
          <li className="leftNavItem relative" onMouseEnter={() => setIsAboutHovered(true)} onMouseLeave={() => setIsAboutHovered(false)}>
              <span className="flex items-center text-black cursor-pointer">
                <FaInfoCircle className="mr-1" />
                About
              </span>
              {isAboutHovered && (
                <ul className="absolute left-0 mt-2 bg-white shadow-md rounded-md overflow-hidden w-40">
                  {/*
                  <li>
                    <Link href="/about" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    About Us
                    </Link>
                  </li>
                */}
                  <li>
                    <Link href="/catalog" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    Catalog
                    </Link>
                  </li>
                  <li>
                    <Link href="/brands" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    Brands
                    </Link>
                  </li>
                  <li>
                    <Link href="/research" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    Research
                    </Link>
                  </li>
                  {/*
                  <li>
                  <Link target="_blank" href="https://docs.google.com/document/d/10p3YmTwo_76pTNMSrE9M2g2PlveXjoQ82VZFl0-HMdw/edit?usp=sharing" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    List of Common EDCs and Toxins
                    </Link>
                  </li>
              */}
                </ul>
              )}
            </li>
          {/*}
          <li className="leftNavItem">
            <Link href="/faqs" className="flex items-center text-black">
              <FaQuestionCircle className="mr-1" />
              FAQs
            </Link>
          </li>
        */}
        {/*
          <li className="leftNavItem">
            <Link href="/blog" className="flex items-center text-black">
              <FaBlog className="mr-1" />
              Blog
            </Link>
          </li>
          */}
          <li className="leftNavItem relative" onMouseEnter={() => setIsContactHovered(true)} onMouseLeave={() => setIsContactHovered(false)}>
              <span className="flex items-center text-black cursor-pointer">
                <FaPhone className="mr-1" />
                Contact
              </span>
              {isContactHovered && (
                <ul className="absolute left-0 mt-2 bg-white shadow-md rounded-md overflow-hidden w-40">

                  <li>
                    <Link href="/feedback" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    <FaComment className="mr-1" />
                    Feedback
                    </Link>
                  </li>
                  {/*
                  <li>
                    <Link href="/cancel" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                    <FaStrikethrough className="mr-1" />
                    Cancel Your Subscription
                    </Link>
                  </li>
                  */}
                </ul>
              )}
            </li>

        </ul>

        <div className="logo-container">
          <Link href="/">
            <img src="/v3searchECOmm_logo.png" alt="searchECOmm" className="w-auto h-10 float-center" />
          </Link>
        </div>
        <ul className="flex space-x-4 justify-end">
          {/*
          <li className="rightNavItem">
            <Link href="/pricing" className="flex items-center text-black">
              <FaDollarSign className="mr-1" />
              Pricing
            </Link>
          </li>
              */}

            <li className="rightNavItem">
              <Link href="/search" className="flex items-center text-black">
                <FaSearch className="mr-1" />
              </Link>
            </li>
          <ul className="flex space-x-4">

          {!isLoading && !error && user ? (
            // Show these links if the user is logged in
            <>
              <li className="rightNavItem">
                <Link href="/api/auth/logout" className="flex items-center text-black">
                  <FaSignOutAlt className="mr-1" />
                  Logout
                </Link>
              </li>
              <li className="rightNavItem">
                <Link href="/cart" className="flex items-center text-black">
                  <FaCartArrowDown className="mr-1" />
                </Link>
              </li>
              <li className="rightNavItem">
                <Link href="/profile" className="flex items-center text-black">
                  <FaUser className="mr-1" />
                </Link>
              </li>
            </>
          ) : (
            // Show these links if the user is not logged in
            <>
              <li className="rightNavItem">
                <Link href="/api/auth/login" className="flex items-center text-black">
                  <FaSignInAlt className="mr-1" />
                  Login
                </Link>
              </li>
              <li className="rightNavItem">
                <Link href="/api/auth/login" className="flex items-center text-black">
                  <FaUserPlus className="mr-1" />
                  Signup
                </Link>
              </li>
            </>
          )}
        </ul>
        </ul>
      </div>
    </nav>
    </div>
    
  );
  
};

export default NavBar;
