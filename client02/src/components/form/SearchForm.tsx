import { useState } from 'react';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
//import { fetchRankedProducts } from '@/pages/api/retrieve';
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import dbConnect from '@/utils/db';
import Link from 'next/link';

const SearchForm = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();
  const { user } = useUser();

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    router.push('/loading')
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, user }), // Send the search query in the request body
        
      });

      if (!response.ok) {
        throw new Error('Query failed');
      }


      // Wait for the JSON response from the server
      //const data = await response.json();

      /*
      const newResponse = await fetch('/api/retrieve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query, user }), // Send the search query in the request body

      })
      //console.log(newResponse)
      //fetchRankedProducts(); // Fetch product data here
       const productData = await newResponse.json();

      //console.log(productData)
      */
      //if (Array.isArray(productData)) {
        // Redirect to the results page with the search results
        
        console.log('productdata populated')
        router.push({
          pathname: '/results',
          query: { query }, // Pass productData as a query parameter
          //productData: JSON.stringify(productData),
        });

      //}


    } catch (error) {
      console.error('Error querying products:', error);
      // Handle the error if needed
    }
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
      <p className="text-xs text-gray-500 mt-2">Signup. Login. Enter A Product. Search.</p><br></br><br></br>

      <p className="text-center text-sm text-gray-600 p-2">
      <i>Don't know what to shop? Click <b><Link target="_blank" href="/catalog">here</Link> </b> to see our catalog!</i>
        </p>

    </form>
  );
};

export default SearchForm;



/*
'use client'
import { useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios'

const SearchForm = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();

    try {
      // Send a POST request to the API route with the search query
      const response = await axios.post('/api/search', { query });

      // Redirect to the results page with the search query as a parameter
      router.push(`/results?query=${encodeURIComponent(query)}`);
    } catch (error) {
      console.error('Error querying products:', error);
    }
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

*/