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
      <main className="flex flex-col items-center justify-center p-6">
        <section id="mission-statement" className="top text-center my-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Shop organic, natural, and non-toxic personal care
          </h1>

        </section>
        <br></br>
        <SearchForm />



        <Link href="/catalog" className="mt-6 px-6 py-2 bg-green-500 text-white rounded-lg shadow">
            View Our Catalog
        </Link>
        <div className="h-50"></div>

      {/* Section with title on the left, paragraph on the left, and image on the right */}
      <section className="my-16 mx-auto max-w-4xl border">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-3xl font-bold text-gray-800 text-center">What Do We Do?</h1>
          <p className="text-gray-600 text-center">
          We are a comparison marketplace <br></br>
          Finding the absolute top-quality organic and natural products<br></br>
          From a select, personally curated list of retailers<br></br>
          Caring about what's <i>inside</i> your products<br></br>
          Offering the best of the best<br></br>
          From all across the web <br></br>
          For you<br></br>
          Our friends<br></br>
          To <b><Link href="/search"> shop ECO</Link></b>          </p>
        </div>
        <div>
          <Image src="/search5.png" alt="Eco-friendly Products" width={600} height={400} />
        </div>
      </div>
  </section>

      <br></br><br></br><br></br><br></br><br></br><br></br>
      <h2 className="text-3xl font-bold text-gray-700 mb-4 text-center"><i>"Finding you around <b>1000</b> non-toxic natural personal care products across the web, with the number growing every day..."</i></h2>

      
      <div className="h-60"></div>

      {/* Section with centered header and paragraph */}

      <section className="text-center my-16 mx-auto max-w-4xl border2">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Do We Serve Who We Serve?</h2>
        <p className="text-gray-600 space-y-4">
        We serve those that are tired<br></br>
          Exhausted<br></br>
          Done<br></br>
          With these toxins, endocrine-disrupting chemicals<br></br>
          These castrating biological agents <br></br>
          That are found in their everyday lives<br></br>
          Toothpaste<br></br>
          Beds<br></br>
          Underwear<br></br>
          Water<br></br><br></br>

          
          We need to mainstream the use of something better<br></br>
          Not what we've been fed since we were babies<br></br>
          Real products<br></br> 
          For a better quality of life.<br></br><br></br><br></br><br></br><br></br><br></br>
          You wake up full of energy from your nice soft bed that gave you a good night's rest<br></br><br></br>
          You're full of vitality and energy, ready to tackle the day<br></br><br></br>
          You don't have strange allergies in the morning from toxins around you and your nose isn't clogged for the first 3 hours of the day<br></br><br></br>
          You take a good bath and instead of the water drying your skin and hair out with all the chlorine in it <br></br><br></br>
          It's left clean <br></br><br></br>
          The eczema, rosacea, psoriasis, or even acne scars that were there a little while back<br></br><br></br>
          Are starting to fade<br></br><br></br>
          You hydrate your hair and skin and style 'em for the day with just a couple products<br></br><br></br>
          That aren't dumped full of chemicals<br></br><br></br>

          You apply some deodorant that isn't dumped with aluminum<br></br><br></br>
          Your skin is glowing and your hair is strong, thick, and healthy<br></br>
          Your clothes don't stink of toxic bleach and who knows what from the laundry <br></br><br></br>
          You put them on and they fit amazingly, and your underwear doesn't itch your sensitive areas<br></br>
          <br></br>
          Leaving bumps and rashes on them<br></br><br></br>

          In fact, none of your clothes are itchy and sweaty and feel oddly <i>breathable.</i><br></br><br></br><br></br><br></br>

          You aren't cutting your life span in half by filling your life with literal known carcinogens in your life<br></br>
          The water you drink, cook, and shower with tastes refreshing and isn't full of everything that shouldn't be there<br></br><br></br>
          The bed you slept on last night and your couches and sofas aren't full of flame retardants that disrupt your hormones<br></br>
          Destroy your kids health and their development<br></br>
          Cause cancer <br></br><br></br><br></br><br></br>
          You can't stop getting compliments on how good your smile and your teeth are<br></br>
          You aren't rubbing toxic toilet paper everywhere it shouldn't be every morning and it feels clean for the first time in years<br></br><br></br>

          <br></br><br></br><br></br><br></br>
          <br></br><br></br><br></br>
          The list goes on...<br></br><br></br>
          This is what the future looks like when you start using the products humans were <i>meant</i> to use<br></br><br></br>
          <br></br><br></br>
          <i><Link href="/research">if you don't believe us, you probably still haven't read <b>this</b></Link></i><br></br>        </p>
      </section>


      <section className="border3 flex flex-wrap items-center justify-between my-16 blend-around-image">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-gray-700 mb-4 text-center">Get In the Habit of Shopping ECO</h2>
          <p className="text-gray-600 mb-8 text-center">
          We've all heard of organic food<br></br>
          We've seen the organic section in the grocery store<br></br>
          But organic and natural is more than just food<br></br><br></br>
          Why?<br></br><br></br>
          Because of all the shit that's been pumped into our lives<br></br><br></br><br></br>
          
          Shopping for something that doesn't have some sort of hidden chemical is not easy<br></br>
          Almost everything around you is toxic<br></br>
          There is a near 100% chance you are touching something<br></br> 
          That is poisonous.<br></br>
          Your chair<br></br>
          Bed<br></br>
          Clothes?<br></br>
          By using searchECOmm<br></br>
          You will be able to get into the easy habit of finding and shopping<br></br>
          From the best list of natural, organic, and amazing stores<br></br>
          Without wasting hours<br></br>
          Days<br></br>
          With that slight frustration in the back of your mind<br></br>
          While trying to find the products you needed<br></br><br></br>
          Making this change is for the better<br></br>
          But it isn't easy<br></br>
          To completely change your entire lifestyle,<br></br>
          It's weird to be paranoid about everything around you<br></br>

          Throwing out everything when you realize it's <i>all</i> trash<br></br>
          You need a way to help you slowly replace your lifestyle and find the right products<br></br>
          This where we come in<br></br>
          {/*For more information on what we do, how this all works, and why you need us, check out our <b><u><Link className="text-blue" href=" /pricing">plans</Link></u></b><br></br><br></br>*/}
          <i className='text-grey'>
          Still don't believe how almost every product around you is poisoning you?<br></br>
          Check <b><Link href="/research">this</Link></b> out
          </i>

          



          </p>
        </div>
        <div className="w-full md:w-1/2">
          <Image
            src="/results03.png" // Replace with the actual image filename
            alt="Image Description"
            width={2400}
            height={1600}
          />
        </div>
      </section>

      <div className="h-96"></div>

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
          <h2 className="text-3xl font-bold text-gray-700 mb-4">Start Shopping for Natural Personal Care Products Today!</h2>
          <p className="text-gray-600 mb-8">
            We're an amazingly simple search engine<br></br>
            That will get you the <br></br>natural<br></br> organic <br></br>non-toxic<br></br>products you need<br></br>
            Sourcing from great retailers that are grossly underrated and hard to find<br></br>
            Providing you with all the data you'll ever need and novel metrics<br></br> With more coming every day,<br></br>
            {/*Customizable filters and algorithms to get the exact product you want from the exact site<br></br>*/}
            And finding you the best deals from across the web<br></br><br></br>

            Start replacing these toxins from your life today by finding the best products out there starting with the essentials <b><Link href="/catalog">here.</Link></b><br></br>
            <br></br>Now<br></br><br></br>
            Let's get <Link className="text-blue rounded-lg shadow-md mb-8" href='/api/auth/login'><u><b>started</b></u></Link>
          </p>
        </div>
      </section>

      {/* Add more sections as needed */}
      
    </main>
    </>
  );
};
