import React from 'react';
import { AppProps } from 'next/app';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { UserProvider } from '@auth0/nextjs-auth0/client';
import '@/styles/globals.css'
import NavBar from '@/components/layout/NavBar';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <DndProvider backend={HTML5Backend}>

      <UserProvider>
        <NavBar />
        <Component {...pageProps} />
      </UserProvider>
    </DndProvider>

  );
}




/*
import '@/styles/globals.css'
import type { AppProps } from 'next/app'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
*/