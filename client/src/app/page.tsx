'use client'

import Image from 'next/image';
import SearchForm from '../components/form/SearchForm';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between p-24 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-700 mb-4">
                Connecting you to  <i> life-saving </i> <br /> organic, eco-friendly, and natural products from all across the web
        </h1>
</div>

      <SearchForm />
    </main>
  );
}
