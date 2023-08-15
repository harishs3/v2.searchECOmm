import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '../components/layout/NavBar';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'searchECOmm',
  description: 'The best stop for organic and natural eco products across the web',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <link rel="icon" href="/leaf_logo.png" />
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer /> 
      </body>
    </html>
  )
}

/*
      <nav className="navbar">
        <div className="navbar-left">
          <a href="/" className="navbar-item">Home</a>
          <a href="/about.html"  className="navbar-item">About</a>
          <a href="/faqs.html" className="navbar-item">FAQs</a>
          <a href="/blog.html" className="navbar-item">Blog</a>
        </div>  
      </nav>
*/