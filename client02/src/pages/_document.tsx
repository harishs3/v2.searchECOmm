import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/NavBar'
import { Html, Head, Main, NextScript } from 'next/document'
import Link from 'next/link'
import { Metadata } from 'next/types'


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

/*
import { useRouter } from 'next/router';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/NavBar';
import Homebar from '@/components/layout/HomeBar';
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  const router = useRouter();
  const isHomePage = router.pathname === '/';

  return (
    <Html lang="en">
      {isHomePage ? <Homebar /> : <Navbar />}
      <Head />
      <body>
        <Main />
        <NextScript />
        <Footer />
      </body>
    </Html>
  );
}

*/