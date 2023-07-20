/*
import { type AppType } from "next/app";
import { api } from "~/utils/api";
import "~/styles/globals.css";

const MyApp: AppType = ({ Component, pageProps }) => {
  return <Component {...pageProps} />;
};

export default api.withTRPC(MyApp);
*/

// pages/_app.ts
import { type AppType } from "next/app";
import { api } from "~/utils/api";
import "~/styles/globals.css";
import { AppProps } from 'next/app';
import React from 'react';
import { UserProvider } from '@auth0/nextjs-auth0/client';

function App({ Component, pageProps }: AppProps) {
  return (
    <UserProvider>
      <Component {...pageProps} />
    </UserProvider>
  );
}

export default api.withTRPC(App)