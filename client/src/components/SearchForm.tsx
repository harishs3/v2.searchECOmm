'use client'
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const SearchForm = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    // Redirect to the results page with the search query as a parameter
    router.push(`/results?query=${encodeURIComponent(query)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Start your search today!"
          className="w-full p-4 pr-16 text-lg border border-gray-300 rounded-md"
        />
        <button type="submit" className="absolute right-4 top-2/4 transform -translate-y-2/4 px-4 py-2 bg-blue-500 text-white rounded-md">
          Q
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">Login. Type Whatever Product You Need. Search.</p>
    </form>
  );
};

export default SearchForm;


/*

'use client'

import { SetStateAction, useState } from 'react';
import { useRouter } from 'next/navigation';

const SearchForm = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    if (query.trim()) {
      router.push(`/results?query=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleChange = (event: { target: { value: SetStateAction<string>; }; }) => {
    setQuery(event.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="relative flex items-center">
        <input
          type="text"
          name="searchQuery"
          value={query}
          onChange={handleChange}
          placeholder="Start your search today!"
          className="w-full p-4 pr-16 text-lg border border-gray-300 rounded-md"
        />
        <button type="submit" className="absolute right-4 top-2/4 transform -translate-y-2/4 px-4 py-2 bg-blue-500 text-white rounded-md">
          Q
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">Login. Type Whatever Product You Need. Search.</p>
    </form>
  );
};

export default SearchForm;

*/