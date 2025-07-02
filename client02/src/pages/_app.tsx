import React, { useEffect, useState } from 'react';
import { AppProps } from 'next/app';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { UserProvider } from '@auth0/nextjs-auth0/client';
import '@/styles/globals.css';
import NavBar from '@/components/layout/NavBar';
import { Roboto, Quicksand, Nunito, Montserrat } from 'next/font/google';
import { useRouter } from 'next/router';
import * as ga from '../ga/lib';

const roboto = Roboto({ weight: ['400'], subsets: ['latin'], variable: '--font-roboto' });
const quicksand = Quicksand({ weight: ['400'], subsets: ['latin'], variable: '--font-quicksand' });
const nunito = Nunito({ weight: ['400'], subsets: ['latin'], variable: '--font-nunito' });
const montserrat = Montserrat({ weight: ['400'], subsets: ['latin'], variable: '--font-montserrat' });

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

  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: any) => {
      ga.pageview(url);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <DndProvider backend={HTML5Backend}>
      <UserProvider>
        <div
          className={
            `${roboto.variable} ${quicksand.variable} ${nunito.variable} ${montserrat.variable} font-sans`
          }
        >
          <head>
            <title>searchECOmm</title>
          </head>
          <NavBar />
          <Component {...pageProps} />
        </div>
      </UserProvider>
    </DndProvider>
  );
}
