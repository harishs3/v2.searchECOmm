'use client'

import Image from 'next/image';
import SearchForm from '../../../client02/src/components/form/SearchForm';
import LoadingIcon from '@/components/results/LoadingIcon';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between p-24 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-700 mb-4">
            Loading
        </h1>
        <LoadingIcon />
      </div>

    </main>
  );
}
