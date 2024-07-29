'use client'
import Link from 'next/link';
import { FaEnvelope, FaTimes, FaBars, FaStrikethrough, FaComment, FaPhone, FaCommentDots, FaHome, FaUser, FaSearch, FaSignOutAlt, FaInfoCircle, FaQuestionCircle, FaBlog, FaDollarSign, FaSignInAlt, FaUserPlus, FaCartArrowDown } from 'react-icons/fa';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useState } from 'react';

const NavBar = () => {
  const { user, isLoading } = useUser();
  const [isAboutHovered, setIsAboutHovered] = useState(false);
  const [isContactHovered, setIsContactHovered] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="navbar">
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex items-center justify-between navbar-container">

          {/* Hamburger Menu Icon for Mobile */}
          <div className="md:hidden z-50">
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
              <div className="flex items-center text-black cursor-pointer">
                <FaInfoCircle className="mr-1" />
                About
              </div>
              {isAboutHovered && (
                <ul className="dropdown absolute left-0 mt-2 bg-white shadow-md rounded-md overflow-hidden w-40">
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
                </ul>
              )}
            </li>
            <li className="leftNavItem relative" onMouseEnter={() => setIsContactHovered(true)} onMouseLeave={() => setIsContactHovered(false)}>
              <div className="flex items-center text-black cursor-pointer">
                <FaPhone className="mr-1" />
                Contact
              </div>
              {isContactHovered && (
                <ul className="absolute left-0 mt-2 bg-white shadow-md rounded-md overflow-hidden w-40">
                  <li>
                    <Link href="/feedback" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                      <FaComment className="mr-1" />
                      Feedback
                    </Link>
                    <Link href="/cancel" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                      <FaTimes className="mr-1" />
                      Cancel
                    </Link>
                  </li>
                </ul>
              )}
            </li>
          </ul>

          <div className="logo-container float-center">
            <Link href="/">
              <img src="/v3searchECOmm_logo.png" alt="searchECOmm" className="w-auto h-10 float-center" />
            </Link>
          </div>

          <ul className="flex space-x-4 justify-end">
            {!isLoading && user ? (
              <>
                <li className="rightNavItem">
                  <Link href="/search" className="flex items-center text-black">
                    <FaSearch className="mr-1" />
                  </Link>
                </li>
                <li className="rightNavItem">
                  <Link href="/pricing" className="flex items-center text-black">
                    <FaDollarSign className="mr-1" />
                    Pricing
                  </Link>
                </li>
                {/*<li className="rightNavItem">
                  <Link href="/profile" className="flex items-center text-black">
                    <FaUser className="mr-1" />

                  </Link>
                </li>*/}
                <li className="rightNavItem">
                  <Link href="/api/auth/logout" className="flex items-center text-black">
                    <FaSignOutAlt className="mr-1" />
                    Logout
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="rightNavItem">
                  <Link href="/search" className="flex items-center text-black">
                    <FaSearch className="mr-1" />
                  </Link>
                </li>
                <li className="rightNavItem">
                  <Link href="/pricing" className="flex items-center text-black">
                    <FaDollarSign className="mr-1" />
                    Pricing
                  </Link>
                </li>
                <li className="rightNavItem">
                  <Link href="/api/auth/login" className="flex items-center text-black">
                    <FaSignInAlt className="mr-1" />
                    Login
                  </Link>
                </li>
                <li className="rightNavItem">
                  <Link href="/api/auth/login" className="flex items-center text-black">
                    <FaUserPlus className="mr-1" />
                    Signup (it's free)
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
