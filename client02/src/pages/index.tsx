'use client'

import Image from 'next/image';
import SearchForm from '../components/form/SearchForm';
import { useEffect } from 'react';

export default function Home() {
  const handleScroll = () => {
    const missionStatement = document.getElementById('mission-statement');
    const searchBar = document.getElementById('search-bar');

    if (missionStatement && searchBar) {
      const scrollPosition = window.scrollY;
      const missionOffset = missionStatement.offsetTop;
      const searchOffset = searchBar.offsetTop;

      if (scrollPosition > missionOffset + 200) {
        missionStatement.classList.add('fade-out');
      } else {
        missionStatement.classList.remove('fade-out');
      }

      if (scrollPosition > searchOffset + 200) {
        searchBar.classList.add('fade-out');
      } else {
        searchBar.classList.remove('fade-out');
      }
    }
  };

  // Attach the scroll event listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <main className="flex flex-col items-center justify-between p-24 min-h-screen">
      <div id="mission-statement" className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-700 mb-4">
          Connecting you to  <i> life-saving </i> <br /> organic, eco-friendly, and natural products from all across the web
        </h1>
      </div>


      <SearchForm />
      {/* Spacer to add more space between the mission statement and search bar */}

      {/* Button */}
      <button className="px-6 py-3 bg-green-500 text-white rounded-lg shadow-md mb-8">
        Click Me
      </button>

      {/* Smaller text */}
      <p className="text-sm text-gray-600 mb-4">This is some smaller text below the button</p>

      {/* Button to About page */}
      <a href="/about" className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md">
        About Us
      </a>
      {/* Spacer to add more space between the mission statement and search bar */}
      <div className="h-96"></div>

      {/* Section with title on the left, paragraph on the left, and image on the right */}
      <section className="flex flex-wrap items-center justify-between my-16">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Title on the left</h2>
          <p className="text-gray-600 mb-8">Paragraph below the title on the left</p>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/searchEngine.jpg" // Replace with the actual image URL
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
      </section>

      <div className="h-96"></div>

      {/* Section with centered header and paragraph */}
      <section className="text-center my-16">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Centered Header</h2>
        <p className="text-gray-600">Paragraph centered in the middle</p>
      </section>

      <div className="h-96"></div>

      {/* Section with title on the right, paragraph on the right, and image on the left */}
      <section className="flex flex-wrap items-center justify-between my-16">
        <div className="w-full md:w-1/2">
          <Image
            src="/path/to/image.jpg" // Replace with the actual image URL
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-right px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Title on the right</h2>
          <p className="text-gray-600 mb-8">Paragraph below the title on the right</p>
        </div>
      </section>

      {/* Add more sections as needed */}
    </main>
  );
};