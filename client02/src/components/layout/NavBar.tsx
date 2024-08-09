'use client'
import Link from 'next/link';
import { FaEnvelope, FaTimes, FaBars, FaStrikethrough, FaComment, FaPhone, FaCommentDots, FaHome, FaUser, FaSearch, FaSignOutAlt, FaInfoCircle, FaQuestionCircle, FaBlog, FaDollarSign, FaSignInAlt, FaUserPlus, FaCartArrowDown } from 'react-icons/fa';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const NavBar = () => {
  const { user, isLoading } = useUser();
  const [isAboutHovered, setIsAboutHovered] = useState(false);
  const [isContactHovered, setIsContactHovered] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    router.push('/loading')
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, user }), // Send the search query in the request body
        
      });

      if (!response.ok) {
        throw new Error('Query failed');
      }


        console.log('productdata populated')
        router.push({
          pathname: '/results',
          query: { query }, // Pass productData as a query parameter
          //productData: JSON.stringify(productData),
        });

      //}


    } catch (error) {
      console.error('Error querying products:', error);
      // Handle the error if needed
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    
  };

  const handleToggleSearch = () => {
    setShowSearchBar(!showSearchBar);
  };

  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const handleScroll = () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    if (currentScroll > lastScrollTop && currentScroll > 100) { // If scrolling down.
      setIsVisible(false);
    } else if (currentScroll < lastScrollTop) { // If scrolling up.
      setIsVisible(true);
    }
    setLastScrollTop(currentScroll <= 0 ? 0 : currentScroll); // For Mobile or negative scrolling
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop]);


  return (
    <div className={`navbar ${!isVisible ? 'hide' : ''} ${showSearchBar ? 'expanded' : 'collapsed'}`}>
      <nav className="nav2 bg-white shadow-md p-4">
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
                  {/*<li>
                    <Link href="/research" className="block px-4 py-2 text-black hover:bg-gray-100 transition duration-300">
                      Research
                    </Link>
                  </li>*/}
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
          {showSearchBar ? (

          <div className="search-bar flex items-center justify-center w-full">
                      <form onSubmit={handleSubmit} className="w-full max-w-md">

            <input
              type="text"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Start your nontoxic search."
              className="w-full h-12 px-4 transition-all duration-300 border-2 border-green-500 focus:border-green-700 outline-none"
              autoFocus
            />
                    </form>

            <button onClick={handleToggleSearch} className="ml-2 text-green-600">
              <FaTimes />
            </button>
          </div>
        ) : (
          <>
            <div className="logo-and-search flex items-center">
              <button onClick={handleToggleSearch} className="search-icon p-2 border-2 border-green-500 rounded-full hover:shadow-lg transition-all duration-300 mr-4">
                <FaSearch className="text-green-600" />
              </button>
              <Link href="/">
                <img src="/v3searchECOmm_logo.png" alt="Logo" className="h-10" />
              </Link>
            </div>
            <div>

            </div>
          </>
        )}
        


          <ul className="flex space-x-4 justify-end">
            {!isLoading && user ? (
              <>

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
