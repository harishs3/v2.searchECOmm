import React from 'react';
import Link from 'next/link';

// Define a type for your brand data
interface Brand {
  name: string;
  image: string;
  link?: string; // Make the link property optional
  description: string;
}

const brandData: Brand[] = [
  { name: 'Dr. Bronner\'s', image: '/drbronlogo.jpg', link: 'https://drbronner.com', description: 'High-quality toothpaste, soaps, lotions, hair concotions, and more. \n For those who want to the purest toothpastes and soaps.'},
  { name: 'Bambu', image: '/bambulogo.webp', link: 'https://www.bambuhome.com/', description: 'All the home bambooware you would ever need. Spoons, plates, cookware, straws, bowls, and whatever else. \n For those who need the higher quality and everyday tools that aren\'t full of plastic.' },
  { name: 'Vanman', image: '/vanmanlogo.jpg', link: 'https://www.vanman.shop/', description: 'Hop on in, he\'s taking down big toothpaste! One of the originals in tallow balms for all purposes, lip balms, premium tooth powder, the new esoteric methods of living, and big plans of an A-Z line for everything you can think of. For those with dental and skincare needs' },
  { name: 'OSEA Malibu', image: '/osealogo.png', link: 'https://oseamalibu.com', description: 'From the beautiful California coast, all the skincare and personal care you need from the sea, with seaweed-infused products and cleaner beauty that helps with all different ailments - aging, moisturization. For those blue sparkling ocean lovers that want an exotic skincare products and personal care from the great blue.' },
  { name: 'Seek BAMBOO', image: '/seekblogo.png', link: 'https://www.seekbamboo.com/', description: 'Why the prevalence of plastics? Seek BAMBOO solves this question with eco-friendly, plastic-free, natural, and chemical free haircare, skincare, and oral care. For those who want quality shampoo bars, bamboo body products, body sponges, great bamboo T.P, and refreshing oral products.' },
  { name: 'Zero Waste Outlet', image: '/zwologo.avif', link: 'https://www.zerowasteoutlet.com/', description: '' },
  { name: 'Primal Life Organics', image: '/primallifelogo.png', link: 'https://www.primallifeorganics.com/', description: '' },
  { name: 'Zero Waste Store', image: '/zwslogo.webp', link: 'https://www.zerowastestore.com/', description: '' },
  { name: 'Fair Indigo', image: '/findigologo.webp', link: 'https://www.fairindigo.com/', description: '' },
  { name: 'Harvest & Mill', image: '/harvestmilllogo.webp', link: 'https://www.harvestandmill.com/', description: '100% organic cotton clothing all sourced from the United States. For those seeking organic, natural clothing.' },
  { name: 'Primally Pure', image: '/primallyPureLogo.png', link: 'https://www.primallypure.com/', description: '' },
  { name: 'Goodwear', image: '/goodwearlogo2.png', link: 'https://www.goodwear.com/', description: '' },
  { name: 'Lumineux', image: '/lumineuxLogo.avif', link: 'https://www.lumineuxhealth.com/', description: '' },
  { name: 'Ettitude', image: '/ettitudeLogo.png', link: 'https://www.ettitude.com/', description: '' },
  { name: 'Alaffia', image: '/alaffiaLogo.png', link: 'https://www.alaffia.com/', description: '' },
  { name: 'Sol Gym', image: '/solgymLogo.webp', link: 'https://www.solgym.org/', description: 'Pure cotton clothing for the gym bros and all the organic gym apparel you need. For those gym bros that care about all aspects of their health' },
  { name: 'Life Without Plastic', image: '/lifewithoutplasticlogo.jpg', link: 'https://www.lifewithoutplastic.com/', description: 'All the plastic free alternatives with stainless steel, linen, muslin, cotton, all other natural accessories. For those that want those random everyday non-plastic accessories, from food containers to different types of bags.' },
  { name: 'Sol Scents', image: '/solScentsLogo.png', link: 'https://www.solscents.com/', description: 'High-quality scents not pumped full of cheap chemicals and fragrances and using the best ingredients for to always smell good whatever the occassion. For those who want good smelling fragrance that isn\'t toxic.' },
  { name: 'Klean Kanteen', image: '/kleanKanteenLogo.webp', link: 'https://www.kleankanteen.com/', description: 'The best stainless steel water bottles with no cheap plastics and with all the related accessories you\'ll need. For all those that need a strong durable water bottle that won\t have plastics leached into it every second.' },
  { name: 'Toad & Co (only Organic Pages)', image: '/toadCoLogo.webp', link: 'https://www.toadandco.com/', description: 'While being a sustainable company, not all their products are fully organic, so we only source from their organic pages. For good organic clothing.' },
  { name: 'Tushy', image: '/tushyLogo.png', link: 'https://www.hellotushy.com/', description: '' },
  { name: 'Cotton Natural', image: '/cottonnaturalLogo.png', link: 'https://www.cottonnatural.com/', description: '' },
  { name: 'SAINT', image: '/saintLogo.png', link: 'https://saintoralhealth.com/', description: '' },
  { name: 'Medley Home', image: '/medleyLogo.png', link: 'https://www.medleyhome.com/', description: '' },
  { name: 'Pronounced Products', image: '/pronouncedLogo1.webp', link: 'https://www.pronouncedproducts.com/', description: '' },
  { name: 'Jolie Skin Co', image: '/jolieLogo.png', link: 'https://www.jolieskinco.com/', description: '' },

  // Add more brands as needed
];

const BrandsPage = () => {
  return (
    <div className="bg-white py-10">
      <br></br><br></br><br></br>
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Brands & Retailers</h1><br></br><br></br><br></br>
        <p className="text-gray-600 mb-8">Here are the amazing brands and retailers we bring to you...</p><br></br>
        <p className="text-gray-600 mb-8 ml-4 text-left"><b><u>{brandData.length}</u> Online Stores Available</b></p>
      </div>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {brandData.map((brand, index) => (
          <div key={index} className="bg-gray-100 p-4 rounded-md text-center">
            {/* Check if link is defined before passing it to Link */}
            {brand.link ? (
              <Link target="_blank" href={brand.link} passHref>
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="mx-auto h-75 w-75"
                  />
                  <br></br>
                  <p className="text-lg font-semibold">{brand.name}</p>
                  <br></br><br></br>
                  <p className='text-lg'>{brand.description}</p>

              </Link>
            ) : (
              // Render a div without a link if link is undefined
              <>
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="mx-auto h-75 w-75"
                />
                <br></br>
                <p className="text-lg font-semibold">{brand.name}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandsPage;
