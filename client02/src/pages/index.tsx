'use client'
import Image from 'next/image';
import SearchForm from '../../../client02/src/components/form/SearchForm';
import { Key, useEffect, useState } from 'react';
import Link from 'next/link';
import { FaInfoCircle } from 'react-icons/fa';
import { useRef } from 'react';
import VideoSection from '@/components/VideoSection';
import BrandSlideshow from '@/components/BrandSlideShow';


// Inside your component
export default function Home() {
  return(
    <main className="flex flex-col items-center justify-center float-center p-40">
        <h1 className="text-4xl font-bold text-gray-500 text-center mb-4">
                Site curently under construction. Join our <Link href="https://searchecomm.us22.list-manage.com/subscribe?u=54331d0268ce7abb8beeb8a22&id=f11bfa77b2">mailing list</Link> for updates on when we open back up.</h1>
    </main>
  )

}