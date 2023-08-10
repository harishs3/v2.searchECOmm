'use client'
import Image from 'next/image';
import SearchForm from '../../../client02/src/components/form/SearchForm';
import { useEffect } from 'react';
import Slideshow from '@/components/SlideShow';
import Link from 'next/link';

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
          Connecting you to  <i> life-saving </i> <br /> products promoting an organic, eco-friendly, and natural lifestyle from all across the web
        </h1>
      </div>

      <div className="mb-10"></div>
      <Slideshow />
      <SearchForm />
      {/* Spacer to add more space between the mission statement and search bar */}
      <div className="mb-4"></div>
      {/* Button */}

      
      <button className="px-6 py-3 bg-green-500 text-white rounded-lg shadow-md mb-8">
        Why ECO?
      </button>

      {/* Smaller text */}
      <p className="text-sm text-gray-600 mb-4">
        Check out the <u><b><i><a href='/blog'>Fertility Crisis Article</a></i></b></u> - COMING SOON to our exclusive ECOblog
        </p>

      {/* Button to About page */}
      <p className="px-6 py-3 text-gray font-bold">What Do We Offer?</p><a href="/pricing" className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md">
        Check out our plans
      </a>
      {/* Spacer to add more space between the mission statement and search bar */}
      <div className="h-96"></div>

      {/* Section with title on the left, paragraph on the left, and image on the right */}
      <section className="flex flex-wrap items-center justify-between my-16 blend-around-image">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4 text-center">What Do We Do?</h2>
          <p className="text-gray-600 mb-8 text-center">
          We are a search engine or comparison site of sorts <br></br>
          Finding the absolute top-quality organic and eco-friendly products<br></br>
          From a select, personally curated list of retailers<br></br>
          Offering the best of the best<br></br>
          From all across the web <br></br>
          For you<br></br>
          Our friends<br></br>
          To shop ECO
          </p>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/images/searchEngine.jpg" // Replace with the actual image filename
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
      </section>

      <div className="h-96"></div>

      {/* Section with centered header and paragraph */}
      <section className="text-center my-16 with-background">
        <h2 className="text-3xl font-bold text-gray-700 mb-4">Why Do We Serve Who We Serve?</h2>
        <p className="text-white-600">
          Well, that's two questions in one <br></br>
          But let's answer both<br></br><br></br>
          We serve those that are tired<br></br>
          Exhausted<br></br>
          Done<br></br>
          With these toxins, endocrine-disrupting chemicals<br></br>
          These castrating biological agents <br></br>
          That are found in their everyday lives<br></br>
          Toothpaste<br></br>
          Beds<br></br>
          Underwear<br></br>
          Water<br></br>
          Your damn water<br></br><br></br>

          Those who <i>hate</i> the microplastics leaching into our water<br></br>
          Like a <b>disease</b><br></br><br></br>
          
          We need to mainstream the use of life-saving products<br></br>
          Not what P&G has fed us since we were babies<br></br>
          Real products<br></br> 
          For a better quality of life.
          
          </p>
      </section>

      <div className="h-96"></div>

      <section className="flex flex-wrap items-center justify-between my-16 blend-around-image">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4 text-center">Get In the Habit of Shopping ECO</h2>
          <p className="text-gray-600 mb-8 text-center">
          Shopping organic, natural, and eco-friendly is not easy in this<br></br>
          <i>"modern" world</i><br></br>
          Almost everything around you is toxic<br></br>
          There is a near 100% chance you are touching something<br></br> 
          That is poisonous.<br></br>
          Your chair<br></br>
          Bed<br></br>
          Clothes?<br></br>
          By using searchECOmm<br></br>
          You will be able to get into the easy habit of finding and shopping<br></br>
          From the best list of natural, organic, and amazing stores<br></br>
          Without being - <br></br>
          Frustrated<br></br>
          Annoyed<br></br>
          Iriitated<br></br>
          Wasting hours - <br></br>
          Sorry,<br></br>
          DAYS<br></br>
          Trying to find the products you needed<br></br><br></br>
          Making this change is for the better<br></br>
          But it isn't easy<br></br>
          To completely change your entire lifestyle,<br></br>
          You can't be paranoid and psychopathic<br></br>
          When you're starting out.<br></br>
          Throwing out everything when you realize it's ALL trash<br></br>
          You need to start at the basics and build up from there<br></br>
          This where we come in<br></br>
          For more information on what we do, check out our <b><u><Link className="text-blue" href="/pricing">plans</Link></u></b>

          



          </p>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/images/searchEngine.jpg" // Replace with the actual image filename
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
      </section>

      <div className="h-96"></div>

      {/* Section with title on the right, paragraph on the right, and image on the left */}
      <section className="flex flex-wrap items-center justify-between my-16">
        <div className="w-full md:w-1/2">
          <Image
            src="/images/startPic.png" // Replace with the actual image filename
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-center px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Let's Get Started!</h2>
          <p className="text-gray-600 mb-8">
            We're an amazingly simple search engine<br></br>
            That will get you the <br></br>clean<br></br> organic <br></br>products you need<br></br>
            Sourcing from small businesses that are grossly underrated and hard to find<br></br>
            With a beautiful UI<br></br>
            Customizable filters to get the exact product you want from the exact site<br></br>
            Finding you the best deals from across the web<br></br>
            Let's get <Link className="text-blue rounded-lg shadow-md mb-8" href='/api/auth/login'><u><b>started</b></u></Link>
          </p>
        </div>
      </section>

      {/* Add more sections as needed */}
    </main>
  );
};