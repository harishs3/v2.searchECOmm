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
  { name: 'Dr. Bronner\'s', image: '/drbronlogo.jpg', link: 'https://drbronner.com', description: 'High-quality toothpaste, soaps, lotions, hair concotions, and more'},
  { name: 'Bambu', image: '/bambulogo.webp', link: 'https://www.bambuhome.com/', description: '' },
  { name: 'Vanman', image: '/vanmanlogo.jpg', description: '' },
  { name: 'OSEA Malibu', image: '/osealogo.png', description: '' },

  // Add more brands as needed
];

const BrandsPage = () => {
  return (
    <div className="bg-white py-10">
      <br></br><br></br><br></br>
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Brands</h1><br></br><br></br><br></br>
        <p className="text-gray-600 mb-8">Here are the amazing brands we bring to you...</p><br></br>
        <p className="text-gray-600 mb-8 ml-4 text-left"><b><u>{brandData.length}</u> Brands Available</b></p>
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
