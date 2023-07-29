import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/NavBar'
import { Html, Head, Main, NextScript } from 'next/document'
import Link from 'next/link'
import { Metadata } from 'next/types'
import { useRouter } from 'next/router';


export const metadata: Metadata = {
  title: 'searchECOmm',
  description: 'The best stop for organic and natural eco products across the web',
}


export default function Document() {
  return (
    <Html lang="en">
      <Link href="/">
        <link rel="icon" href="/favicon.ico" />
      </Link>      
      <Navbar />
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
      <Footer />
    </Html>
  )
}

