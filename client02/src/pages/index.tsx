'use client'
import Image from 'next/image';
import SearchForm from '../../../client02/src/components/form/SearchForm';
import { useEffect, useState } from 'react';
import Slideshow from '@/components/SlideShow';
import Link from 'next/link';
import { FaInfoCircle } from 'react-icons/fa';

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


  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000); 
  
    return () => clearTimeout(timer);
  }, []);
  
  const [isExpanded, setIsExpanded] = useState(true);
  const [isExpanded2, setIsExpanded2] = useState(true);
  const [isExpanded3, setIsExpanded3] = useState(true);
  
  const toggleContent = (section: any) => {
    if (section === 1) {
      setIsExpanded(!isExpanded);
    } else if (section === 2) {
      setIsExpanded2(!isExpanded2);
    } else if (section === 3) {
      setIsExpanded3(!isExpanded3);
    }
    console.log(`Section ${section} is now expanded: ${isExpanded}/${isExpanded2}/${isExpanded3}`);
  };


  const [bgColor, setBgColor] = useState('bg-blue-500'); // Default color

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const colors = ['bg-sea-green-500', 'bg-serene-blue-500', 'bg-sea-green-600', 'bg-serene-blue-600'];
      const colorIndex = Math.min(Math.floor(scrollPosition / 500) % colors.length, colors.length - 1);
      setBgColor(colors[colorIndex]);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  return (
    <>
      <main className="flex flex-col items-center justify-center p-6 float-center">

      <section id="mission-statement" className="flex flex-col items-center justify-center my-8">
        <br></br><br></br>
        <h1 className="text-4xl font-bold text-gray-800 text-center">
          Discover organic, natural, and non-toxic products.
        </h1>
        <br></br><br></br><br></br>

        <div className="mt-4 mb-6">
          <SearchForm />
        </div>

        <Link href="/catalog" className="mt-6 px-6 py-2 bg-green-500 text-white rounded-lg shadow">
          View Our Catalog
        </Link>
      </section>


        <div className="h-50"></div>

      {/* Section with title on the left, paragraph on the left, and image on the right */}
      <section className="my-16 mx-auto max-w-4xl border">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-3xl font-bold text-gray-800 text-center">What Do We Do?</h1>
          <p className="text-gray-600 text-center">
          Let's be honest:<br></br><br></br>
          You don't want to waste hours researching and finding the organic, natural, non-toxic products you need,<br></br><br></br><br></br>
          That's why we made this site for <i>you</i>.<br></br><br></br>
          We find the best natural and non-toxic products<br></br>
          From a select, personally curated list of retailers<br></br>
          Caring about what's <i>inside</i> your products<br></br>
          So you can find your ONNT products faster and with ease.<br></br><br></br>

          The brands we highlight and bring to you have products that are free of the modern endocrine disruptors and the laundry list of toxins. <br></br><br></br>
          All of them in one place for you to continue on your journey for better health.<br></br><br></br>
          We're bringin you around <b>1000</b> products to discover in a curated list of trustworthy brands.<br></br><br></br><br></br>
          <Link href='/api/auth/login'><b>Sign up here today for free so you can start your search</b></Link> 
          <br></br><br></br><br></br>
          <Link href="/feedback"><i>Click here to reccomend a new business to add!</i></Link>
          </p>
        </div>
        <div>
          <Image src="/search5.png" alt="Eco-friendly Products" width={600} height={400} />
        </div>
      </div>
  </section>

      <br></br><br></br><br></br><br></br><br></br><br></br>
      {/*<h2 className="text-3xl font-bold text-gray-700 mb-4 text-center"><i>"Finding you around <b>1000</b> non-toxic natural personal care products across the web, with the number growing every day..."</i></h2>
*/}
      
      {/* Section with centered header and paragraph */}

      {/*<section className="text-center my-16 mx-auto max-w-4xl border2">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Do We Serve Who We Serve?</h2>
        <p className="text-gray-600 space-y-4">
          We serve those that are tired, exhausted, and done with:<br></br><br></br>
          <ul className="list-disc space-y-2 ml-6 text-lg text-gray-600">
            <strong>Toxins and endocrine-disrupting chemicals</strong> found in everyday products.<br></br><br></br>
            And <i>need</i><br></br><br></br>
            <strong>Non-toxic beds</strong> for a better quality of sleep.<br></br><br></br>
            <strong>Non-toxic skincare products</strong> that help fade eczema, rosacea, psoriasis, and all your skin ailments.<br></br><br></br>
            <strong>Aluminum-free deodorant</strong> for a healthy smell.<br></br><br></br>
            <strong>Glowing skin and strong, healthy hair</strong> without the toxic chemicals.<br></br><br></br>
            <strong>Natural soft and comfortable clothes</strong> washed without toxic detergents, free from petroleum plastics and irritants.<br></br><br></br>
            Avoiding <b><i>known carcinogens</i></b> in daily life.<br></br><br></br>
            <strong>Refreshing water</strong> for drinking, cooking, and showering, free from contaminants.<br></br><br></br>
            <strong>Flame retardant-free furniture</strong> to prevent hormone disruption and protect children's health.<br></br><br></br>
            Receiving <strong>compliments on your smile and teeth</strong>, thanks to non-toxic oral care.<br></br><br></br>
          </ul><br></br><br></br><br></br>
          This is the future when you start using the products humans were meant to use. Discover the true benefits of living a toxin-free lifestyle.
          <br></br><br></br><br></br>
          <a href="/research" className="underline text-blue-600">Learn more about the research behind these benefits.</a>
        </p>
        <p className="text-xs text-gray-800 mb-4"><i><br></br>
          Medical disclaimer: none of the above is medical advice and we are not medical professionals nor are we guaranteeing any results from our service or making any claims about products found here.
          </i></p>
      </section>*/}



      <section className="border3 flex flex-wrap items-center justify-between my-16 blend-around-image">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-garay-700 mb-4 text-center">Get In the Habit of Shopping ECO</h2>
          <p className="text-gray-600 mb-8 text-center">
            We make sure you <i>never</i> have to compromise on the quality of your products and <b>what's in them</b>.<br></br><br></br>
            Browse through the products we have collected by search,<br></br>
            Or explore the brands in the <Link href="/brands">Brands</Link> page...<br></br><br></br><br></br>
            We provide you with the one stop you need to find the natural & nontoxic products you <i>deserve</i>.
          {/*
          We've all heard of organic food<br></br>
          We've seen the organic section in the grocery store<br></br>
          But organic and natural is more than just food<br></br><br></br>
          Why?<br></br><br></br>
          Because of all the BS that's been pumped into our lives<br></br><br></br><br></br>
          
          Shopping for something that doesn't have some sort of hidden chemical is not easy<br></br>
          Almost everything around you is toxic<br></br>
          There is a near 100% chance you are touching something<br></br> 
          That is poisonous.<br></br>
          Your lotion<br></br>
          Your bed<br></br>
          Your clothes?<br></br>
          By using searchECOmm<br></br>
          You will be able to get into the easy habit of finding and shopping<br></br>
          From the best list of natural, organic, and amazing stores<br></br>
          Without wasting hours<br></br>
          Days<br></br>
          With that slight frustration in the back of your mind<br></br>
          While trying to find the products you need<br></br><br></br>
          Making this change is for the better<br></br>
          But it isn't easy<br></br>
          To completely change your entire lifestyle,<br></br>
          It's weird to be paranoid about everything around you<br></br>

          Throwing out everything when you realize it's <i>all</i> trash<br></br>
          You need a way to help you slowly replace your lifestyle and find the right products<br></br>
          This where we come in<br></br><br></br>
          */}
          {/*For more information on what we do, how this all works, and why you need us, check out our <b><u><Link className="text-blue" href=" /pricing">plans</Link></u></b><br></br><br></br>*/}


          



          </p>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/secommback5.png" // Replace with the actual image filename
            alt="Image Description"
            width={2400}
            height={1600}
          />
        </div>
      </section>

      <div className="h-96"></div>

      {/*<section className="text-center my-16 mx-auto max-w-4xl border2">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">How Do We Help?</h2>
        <p className="text-gray-600 space-y-4">
        So what do we even help with?<br></br>

        We ensure you are shopping with <b>extremely specific high-quality standards</b> for the products you buy<br></br><br></br>
        That are free of random chemicals, carcinogens<br></br>
        Beyond the regular chemicals everyone knows about<br></br>
        <i>Parabens, phthalates, sulfates, dyes...</i><br></br>
        Because there's <b><i>way more</i></b> than that.<br></br><br></br>
        We provide a list of exclusive and trustworthy retailers<br></br>
        So you can be sure you are purchasing good products<br></br>
        And you always have good places to shop from<br></br><br></br>
        We provide the basic product data you need and our own product data<br></br>
        Of an ECOscore and review ratio<br></br><br></br>
        Counting the number of good ingredients in each product<br></br><br></br>
        And determining the quality of the product based on the review number <i>and</i> the review numbers<br></br>
        <br></br>
        We flag and ban products that don't meet our standards automatically and manually,<br></br>
        Because we want to be able to provide you amazing product from amazing sites but also remove the products that don't meet our standards<br></br><br></br>
        We provide <b>ingredients and materials</b> lists to <i>actually know</i> what the heck is in your products<br></br>
        And you can <b>filter</b> the products using the regular metrics <i>and</i> based off of the ingredients and materials in those products.<br></br><br></br>
        Finally, we provide constant feedback support to guide you to find good products, solve problems with bad products and stores, and get immediate feedback about products<br></br><br></br>
        All to bring power back to the consumer, which has been <b><i>stolen</i></b> from you,<br></br><br></br>
        Because of low-quality toxic ingredients and materials in your clothing, skin care, hair care, and oral care...<br></br><br></br>
        That you didn't even <i>know</i> about.<br></br><br></br><br></br>
        And we add onto our ECOscore lists and banning and flagging lists, <br></br>Aiming to add new stores every month to bring more options<br></br>
        That get better over time.<br></br><br></br><br></br><br></br>
        That's what we provide.
        <br></br>

      </p><br></br>
      </section>
      */}

      

      {/* Section with title on the right, paragraph on the right, and image on the left */}
      <section className="border4 flex flex-wrap items-center justify-between my-16">
        <div className="w-full md:w-1/2">
          <Image
            src="/secommBackCrop.png" // Replace with the actual image filename
            alt="Image Description"
            width={600}
            height={400}
          />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-center px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Start Shopping for Nontoxic Personal Care Products Today!</h2>
          <p className="text-gray-600 mb-8">
            We're a simple search site<br></br>
            That will get you the <br></br>natural<br></br> organic <br></br>non-toxic<br></br>products you need<br></br>
            Sourcing from great retailers that are grossly underrated and hard to find<br></br>
            With more coming every day,<br></br>
            And finding you the nontoxic products you need for your home and your health.<br></br><br></br>

            Start replacing these toxins from your life today by finding the best products out there starting with the essentials <b><Link href="/catalog">here.</Link></b><br></br>
            <br></br>Now<br></br><br></br>
            Let's get <Link className="text-blue rounded-lg shadow-md mb-8" href='/api/auth/login'><u><b>started</b></u></Link>
          </p>
        </div>
      </section>

      <p className="email-list text-gray-600 mb-8">
        <Link href="https://linktr.ee/searchecomm">Join the email list here for stories, insights, updates, and the sublte & occasional self-promotion.</Link>
      </p>

      {/* Add more sections as needed */}
      <i>We are not affiliated or sponsored by any of the sites here and all data of these sites is publicly available data collected and filtered by us to make finding and shopping for these products easier.</i>
      
    </main>
    </>
  );
};
