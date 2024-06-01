import Footer from '@/components/layout/Footer'
import { Html, Head, Main, NextScript } from 'next/document'
import Link from 'next/link'
import { Metadata } from 'next/types'


export const metadata: Metadata = {
  title: 'searchECOmm',
  description: 'Natural and Nontoxic Products',//'The best stop for organic and natural products across the web',
}


export default function Document() {
  return (
    <Html lang="en">
        <Link href="/">
          <link rel="icon" href="/favicon.ico" />
        </Link>      
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link href="https://fonts.googleapis.com/css2?family=Adamina&display=swap" rel="stylesheet"/>
          {/* Global Site Tag (gtag.js) - Google Analytics */}
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
              page_path: window.location.pathname,
            });
          `,
            }}
          />
      </Head>      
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