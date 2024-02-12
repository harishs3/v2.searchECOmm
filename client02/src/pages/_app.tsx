import React, { useEffect, useState } from 'react';
import { AppProps } from 'next/app';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { UserProvider, useUser } from '@auth0/nextjs-auth0/client';
import '@/styles/globals.css'
import NavBar from '@/components/layout/NavBar';
import { Source_Sans_3 ,Varela, Roboto, Open_Sans, Quicksand, Nunito, Montserrat } from 'next/font/google'
import { title } from 'process';
const quicksand = Roboto({   weight: '400',subsets: ['latin'] })

export default function App({ Component, pageProps }: AppProps) {

  const [navBarVisible, setNavBarVisible] = useState(true);
  let lastScrollY = 0;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setNavBarVisible(false);
      } else {
        setNavBarVisible(true);
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
      <DndProvider backend={HTML5Backend}>

        <UserProvider><div className='m-7'>
          <head>
            <title>searchECOmm</title>
          </head>
          <NavBar>

          </NavBar>
          <Component {...pageProps} />
          </div>
        </UserProvider>
        
      </DndProvider>
  );
}


/*
  const { user } = useUser();
  const paywallRedirectURL = `https://buy.stripe.com/test_bIYbMf2bzgEN7KweUU`;

  useEffect(() => {
    if (user) {
      // User is logged in, perform redirection logic here
      if (paywallRedirectURL) {
        window.location.href = paywallRedirectURL;
      }
    }
  }, [user]);
*/

/*
import '@/styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
*/