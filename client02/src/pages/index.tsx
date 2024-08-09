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


  interface Brand {
    name: string;
    image: string;
    link?: string; 
    description: string;
  }

  const brandData: Brand[] = [
    //{ name: 'Dr. Bronner\'s', image: '/drbronlogo.jpg', link: 'https://drbronner.com', description: 'High-quality toothpaste, soaps, lotions, hair concotions, and more. \n For those who want to the purest toothpastes and soaps.'},
    //{ name: 'Bambu', image: '/bambulogo.webp', link: 'https://www.bambuhome.com/', description: 'All the home bambooware you would ever need. Spoons, plates, cookware, straws, bowls, and whatever else. \n For those who need the higher quality and everyday tools that aren\'t full of plastic.' },
    { name: 'Vanman', image: '/vanmanlogo.jpg', link: 'https://www.vanman.shop/', description: 'Hop on in, he\'s taking down big toothpaste! One of the originals in tallow balms for all purposes, lip balms, premium tooth powder, the new esoteric methods of living, and big plans of an A-Z line for everything you can think of. For those with dental and skincare needs' },
    { name: 'Primal Life Organics', image: '/primallifelogo.png', link: 'https://www.primallifeorganics.com/', description: 'Revolutionizing our personal care industry through eliminating harmful and dangerous toxins that pollute and destroy our bodies. For those looking for non-toxic skin hair and dental products with deodorant, balms, different lotions, sun protection, shaving cream, brushes and toothpowders and pastes, and more.' },
    { name: 'Primally Pure', image: '/primallyPureLogo.png', link: 'https://www.primallypure.com/', description: 'A more primal and natural way to live with the best quality products in hair and body, skin, and basic home personal care. For those looking for soaps, candles, shampoos, sprays, balms, oils, cleansers, masks, and skin-specific regimens.' },
    { name: 'Sol Gym', image: '/solgymLogo.webp', link: 'https://www.solgym.org/', description: 'Pure cotton clothing for the gym bros and all the organic gym apparel you need. For those gym bros that care about all aspects of their health' },
    { name: 'Sol Scents', image: '/solScentsLogo.png', link: 'https://www.solscents.com/', description: 'High-quality scents not pumped full of cheap chemicals and fragrances and using the best ingredients for to always smell good whatever the occassion. For those who want good smelling fragrance that isn\'t toxic.' },
    { name: 'Ryker Clothing', image: '/rykerLogo.avif', link: 'https://www.rykerclothingco.com/', description: 'Polyester, rayon, elastane... it\'s all just another word for plastic. You\'re wrapping your entire body (and down there) with endocrine disrupting plastic. \n For those seeking natural fiber gym clothing like wool, bamboo, cotton, hemp, and tencel without the endocrine disrupting plastic-based synthetic fibers.'},//'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },
    { name: 'Health y Sol', image: '/healthysolLogo.webp', link: 'https://healthysolsoap.com/', description: 'All organic natural ingredient tallow soaps and tallow products so good and so delicious that you could eat it! For those looking for tallow liquid and bar soaps and tallow balms.'},
    { name: 'Rowe Casa Organics', image: '/roweCasaLogo.png', link: 'https://rowecasaorganics.com/', description: 'Safe, natural, and non-toxic products that you can trust. For those looking for supplements and wellness products, hair and body care, and other personal care products.'},
    { name: '(Better) Biöm', image: '/biomLogo.webp', link: 'https://betterbiom.com/', description: 'NO BS products without questionable ingredients and compromising products. For those looking for tooth tablets, mouthwash, floss, toothpaste, and cleansers.'},
    { name: 'Organic Jaguar', image: '/organicJaguarLogo.webp', link: 'https://organicjaguar.com/', description: 'Providing you amazing natural products that make you happier and healthier. For those looking for everything from shower filters to underwear and lotions, balms, shampoo, and more.'},
    { name: 'FountainHead Hair', image: '/fountainheadLogo.webp', link: 'https://fountainheadhair.shop/', description: 'Natural handmade hair care providing restorative and healing products. For those looking for natural shampoos and hair oils.'},
    
    { name: 'Honey Girl Organics', image: '/honeyGirlLogo.webp', link: 'https://honeygirlorganics.com/', description: 'Toxin–free USDA certified organic clean beauty powered by bees. For those looking for creams, serums, balms, masks, and lotions.'},
    { name: 'Kossma', image: '/kossmaLogo.webp', link: 'https://kossma.com/', description: 'Ancestral low PUFA animal-based skincare. For those looking for serums, oils, balms, and supplements.'},
    { name: 'HONOR', image: '/honorLogo1.webp', link: 'https://honorskinbody.com/', description: 'Nontoxic holistic and nourishing skincare and makeup. For those looking for baby skin and hair care, cleansers, and more.'},
    
    { name: 'SEVO', image: '/sevoLogo.webp', link: 'https://sevo-skincare.com/', description: 'Anti-aging skincare working as hard as you. For those looking for morning and evening serums and methylene blue tallow based balms and deodorants.'},
    { name: 'Ancient Healings', image: '/ancientHealingLogo.avif', link: 'https://ancient-healings.com/', description: 'Tallow-based solutions to every problem, helping you replace your chemical cosmwtics with natural alternatives. For those looking for balms, tooth powders, bug balms, deodorant, wellness serums, tallow soaps, and more.'},
    { name: 'Chaparral Theory', image: '/chaparralTheoryLogo.avif', link: 'https://chaparraltheory.com/', description: 'Herbal-infused, tallow based skincare made without essential oils, grass fed & finished, with wild organic herbs and low PUFA oils. For those looking for balms, cleansers, hydrosols, salts, serums, masks, and other herbal and tallow remedies.'},
  
    { name: 'Blinking Owl Acres', image: '/blinkingOwlLogo.webp', link: 'https://blinkingowlacres.com/', description: 'Holistic makeup and skincare with the highest quality ingredients and the most natural, wholesome products. For those looking for makeup sets, foundations, primers, balms, serums, oils, and skincare rituals and kits.'},
    { name: 'Circular Bodies', image: '/circularBodiesLogo.png', link: 'https://circularbodies.com/', description: 'Biodegradable products for your home and body using non-toxic recipes that are safe for you and the earth. For those looking for sun creams, deodorants, bars, balms, sprays, and zero waste biodegradable kits.'},
    { name: 'Wonder Oral', image: '/wonderOralLogo.png', link: 'https://wonderoralwellness.com/', description: 'Holistic oral wellness products that are effective and toxic-free for happy smiles and cavity free teeth. For those looking for dental kits, toothbrushes, toothpowders, floss, and oral education products.'},
  
  
    //'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },
    //{ name: 'OSEA Malibu', image: '/osealogo.png', link: 'https://oseamalibu.com', description: 'From the beautiful California coast, all the skincare and personal care you need from the sea, with seaweed-infused products and cleaner beauty that helps with all different ailments - aging, moisturization. For those blue sparkling ocean lovers that want an exotic skincare products and personal care from the great blue.' },
    //{ name: 'Seek BAMBOO', image: '/seekblogo.png', link: 'https://www.seekbamboo.com/', description: 'Why the prevalence of plastics? Seek BAMBOO solves this question with eco-friendly, plastic-free, natural, and chemical free haircare, skincare, and oral care. For those who want quality shampoo bars, bamboo body products, body sponges, great bamboo T.P, and refreshing oral products.' },
    // { name: 'Zero Waste Outlet', image: '/zwologo.avif', link: 'https://www.zerowasteoutlet.com/', description: 'Providing the highest-quality zero-waste environmentally friendly plastic-free products at the lowest prices possible. For those looking for everyday bathroom, kitchen, travel, laundry, and cleaning products that are free of our common toxic waste and materials.' },
    //{ name: 'Fair Indigo', image: '/findigologo.webp', link: 'https://www.fairindigo.com/', description: 'Fair-trade pure organic cotton cloting reducing the use of harmful pesticides, cleaner clothing dyes, and more natural and clean apparel. For men and women looking for tees, sweaters, dresses, jackets, and pants.' },
    //{ name: 'Harvest & Mill', image: '/harvestmilllogo.webp', link: 'https://www.harvestandmill.com/', description: '100% organic cotton clothing all sourced from the United States. For those seeking organic, natural clothing.' },
    //{ name: 'Goodwear', image: '/goodwearlogo2.png', link: 'https://www.goodwear.com/', description: 'One of the best American-made authentic brands manufacturing premium cotton staples since 1983 with the highest-quality classic apparel. For anyone looking for anything from short to long sleeves, shorts, sweatpants, hoodies, sweatshirts, henleys, polos, crewnecks, fleeces, and other timeless apparel.' },
    //{ name: 'Lumineux', image: '/lumineuxLogo.avif', link: 'https://www.lumineuxhealth.com/', description: 'Better oral care with plant and mineral rich formulas that balance out your microbiome without posioning your mouth with industrial waste and SLS. For those looking for mouthwash, whitening tools, toothpaste, and toothbrushes.' },
    //{ name: 'Ettitude', image: '/ettitudeLogo.png', link: 'https://www.ettitude.com/', description: 'Luxurious soft and toxin-free bedding and bath products made with organic bamboo that boosts your sleep and keeps you healthy. For those looking for duvets, bed sheets, mattresses, bathrobes, pillows, pillowcases, hair towels, and basic bedding neccessities.' },
    //{ name: 'Alaffia', image: '/alaffiaLogo.png', link: 'https://www.alaffia.com/', description: 'Nourishing hand-crafted shea butter products for skin and hair. For those in need of body washes, bubble baths, lotions, balms, butters, pils, soaps, moisturizers, cleansers, conditioners, and hair cremes.' },
    //{ name: 'Life Without Plastic', image: '/lifewithoutplasticlogo.jpg', link: 'https://www.lifewithoutplastic.com/', description: 'All the plastic free alternatives with stainless steel, linen, muslin, cotton, all other natural accessories. For those that want those random everyday non-plastic accessories, from food containers to different types of bags.' },
    //{ name: 'Klean Kanteen', image: '/kleanKanteenLogo.webp', link: 'https://www.kleankanteen.com/', description: 'The best stainless steel water bottles with no cheap plastics and with all the related accessories you\'ll need. For all those that need a strong durable water bottle that won\'t have plastics leached into it every second.' },
    //{ name: 'Toad & Co (only Organic Pages)', image: '/toadCoLogo.webp', link: 'https://www.toadandco.com/', description: 'While being a sustainable company, not all their products are fully organic, so we only source from their organic pages. For good organic clothing.' },
    //{ name: 'Tushy', image: '/tushyLogo.png', link: 'https://www.hellotushy.com/', description: 'Changing the future of your hole bathroom experience with products that customers loose their sh!t over for cleaner personal hygiene, quality of passing, and cleaning. For those looking for bidets, squat stools, toilet papers, toilet cleaners, and bum towels.' },
    //{ name: 'Cotton Natural', image: '/cottonnaturalLogo.png', link: 'https://www.cottonnatural.com/', description: 'That casual beach resort holiday style clothing that makes you feel the sea breeze blowing in your face, but made with pure 100% Peruvian Pima cotton. For those wanting that beachy resort styled cotton tops, shorts, skirts, dresses, pants, and all basic clothing.' },
    //{ name: 'SAINT', image: '/saintLogo.png', link: 'https://saintoralhealth.com/', description: 'Saint-like oral products developed with natural ingredients free of everything bad providing cleaner safer oral care. For those looking for toothpastes, flosses, toothbrushes, whitening tools, and tongue scrapers.' },
    // { name: 'Medley Home', image: '/medleyLogo.png', link: 'https://www.medleyhome.com/', description: 'Living made to last - building a healthier way of living by producing natural eco-certified high-quality materials for comfy and resilient furniture. For those looking for sofas, sectionals, chairs, bedroom needs, dining furniture, accents, and all the everyday furniture we use.' },
    //{ name: 'Pronounced Products', image: '/pronouncedLogo1.webp', link: 'https://www.pronouncedproducts.com/', description: 'Finally. Products you can pronounce. Seed oil free and toxin free. Currently serving you a breezy honey borboun soap and styling pomade.' },
    //{ name: 'Jolie Skin Co', image: '/jolieLogo.png', link: 'https://www.jolieskinco.com/', description: 'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },
  
  ];

  return (
    <>
      <main className="flex flex-col items-center justify-center float-center">

      <section id="mission-statement" className="bg-gradient-to-w section1 flex flex-col items-center justify-center my-8 full-width-section">
      <br></br><br></br><br></br><br></br>
        <h1 className="text-4xl font-bold text-gray-500 text-center mb-4">
          Discover organic, natural, nontoxic products.
        </h1>
        <br></br><br></br>
          {/*<BrandSlideshow />*/}

        <br></br>
        <div className="mb-6">
          <SearchForm />
        </div>

        <Link href="/catalog" className="catalogButton mt-6 px-6 py-2 text-white rounded-lg shadow">
          View Our Catalog
        </Link>
      </section>

      <section id="why-searchECOmm" className="section2 flex flex-wrap items-center justify-center my-16 bg-white">
        <div className="w-full md:w-1/2 px-10 py-10">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Why searchECOmm?</h2>
          <p className="text-gray-600">
            We ensure you NEVER have to compromise on the quality of the ingredients in the products around you.
          </p><br></br>
          <Link href="/api/auth/login" className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 flex flex-col">
            Make An Account Here Today To Get Started!
          </Link>
          <i><p className="text-sm text-gray-200 mt-2">(it's free, of course)</p></i>
        </div>
        <div className="flex flex-col w-full md:w-1/2">
          <img src="/naturalProducts.jpg" alt="Eco-friendly Products" style={{ width: '100%', height: 'auto' }} />
        </div>
      </section>

      <div className="h-50"></div>
      <section className="section3 bg-gradient-to-r from-white to-[#f4e4cd] p-6">
          <div className="container mx-auto text-center">
              <h2 className="text-3xl text-gray-800">
                  Shop from specially curated retailers for the natural, nontoxic products you <i>deserve</i>
              </h2>
          </div>
      </section>

      {/* Section with title on the left, paragraph on the left, and image on the right */}
      <section className="mx-auto section4 bg-gradient-to-s">
        <div className="flex flex-col grid md:grid-cols-2 gap-8 items-center">
          <div>
          <VideoSection />      
          </div>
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

        </div>
      </section>


      {/* Section with centered header and paragraph */}



      <section className="section5 flex flex-wrap items-center justify-between my-16 blend-around-image">
        <div className="w-full md:w-1/2 text-center md:text-left px-4">
          <h2 className="text-3xl font-bold text-garay-700 mb-4 text-center">Get In the Habit of Shopping ECO</h2>
          <p className="text-gray-600 mb-8 text-center">
            We make sure you <i>never</i> have to compromise on the quality of your products and <b>what's in them</b>.<br></br><br></br>
            Browse through the products we have collected by search,<br></br>
            Or explore the brands in the <Link href="/brands">Brands</Link> page...<br></br><br></br><br></br>
            We provide you with the one stop you need to find the natural & nontoxic products you <i>deserve</i>.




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



      

      {/* Section with title on the right, paragraph on the right, and image on the left */}
      <section className="section6 flex flex-wrap items-center justify-between my-16">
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

      <p className="email-list text-gray-600 mb-8 m-5">
        <Link href="https://linktr.ee/searchecomm">Join the email list here for stories, insights, updates, and the sublte & occasional self-promotion.</Link>
      </p>

      {/* Add more sections as needed */}<br></br>
      <p className="text-gray-600 mb-8 m-5">

      <i>Some of the companies listed have affiliate programs, however many don't. Affiliates are used to support the businesses listed and our own platform as well and does not affect the quality of the products.</i>
      </p>

    </main>
    </>
  );
};
