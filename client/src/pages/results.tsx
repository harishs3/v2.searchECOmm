import Navbar from '../../../client02/src/components/layout/NavBar';
import { NextPage } from 'next';
//import Sidebar from '@/components/results/SideBar';
import productData from './productData.json';
import { useState } from 'react';

// Create an interface for the product object
interface ResultsProduct {
  url: string;
  image: string;
  storeName: string;
  title: string;
  description: string;
  originalPrice: string;
  salePrice: string;
  shippingInfo: string;
  reviewScore: string;
  reviewNumber: string;
  ECOscore: number;
}             
<img src="/images/blueRibbon.jpg" alt="Blue Ribbon" className="absolute top-0 left-0 w-12" />


const ResultsPage: NextPage = () => {
  // Convert the JSON data to an array of ResultsProduct objects
  const parsedProductsData: ResultsProduct[] = productData.map((product: any) => ({
    url: product.url,
    image: product.image,
    storeName: product.storeName,
    title: product.title,
    description: product.description,
    originalPrice: product.originalPrice,
    salePrice: product.salePrice,
    shippingInfo: product.shippingInfo,
    reviewScore: product.reviewScore,
    reviewNumber: product.reviewNumber,
    ECOscore: product.ECOscore,
  }));

  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

 return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Search results for... {}</h1>
      </div>
      <div className="flex">
        {/* Sidebar */}
        <div className="w-1/4">
          <Sidebar />
          {/* Draggable and Clickable Boxes */}
          <div className="flex flex-wrap justify-between">
            {/* Box 1 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 1
            </div>
            {/* Box 2 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 2
            </div>
            {/* Box 3 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 3
            </div>
            {/* Box 4 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 4
            </div>
            {/* Box 5 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 5
            </div>
            {/* Box 6 */}
            <div className="w-1/2 p-4 border cursor-move">
              Box 6
            </div>
          </div>
        </div>

        {/* Product Cards */}
        <div className="w-3/4">
          {/* Top Product */}
          <div className="mb-8">
            <div className="relative">
            <img src="/images/royalRibbon.jpg" alt="Blue Ribbon" className="absolute top-0 left-0 w-12" />
            <div className="w-full bg-white text-black p-4 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">{parsedProductsData[0].storeName}</h3>
                <h3 className="text-lg font-semibold mb-2">{parsedProductsData[0].title}</h3>
                <img src={parsedProductsData[0].image} alt={parsedProductsData[0].title} className="w-full h-64 object-cover mb-2" />
                <div className="flex items-center">
                  {/* Sale Price */}
                  <p className="text-sm mr-2">${parsedProductsData[0].salePrice}</p>
                    {/* Original Price (if available) */}
                    {parsedProductsData[0].originalPrice !== 'N/A' && (
                    <p className="text-sm line-through text-red-500">${parsedProductsData[0].originalPrice}</p>
                  )}
                </div>
                <p className="text-sm">{parsedProductsData[0].reviewScore} stars</p>
                <p className="text-sm">{parsedProductsData[0].reviewNumber} reviews</p>
                <p className="text-sm">{parsedProductsData[0].description}</p>
                <a href={parsedProductsData[0].url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                  View on {parsedProductsData[0].storeName}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap">
            {parsedProductsData.slice(1).map((product: ResultsProduct, index: number) => (
              <div
                key={index}
                className={`w-1/3 p-4 bg-white border rounded-lg mb-4 relative ${index === 0 ? 'bg-silver' : index === 1 ? 'bg-bronze' : ''}`}
              >
                {/* Product Number */}
                <div className="absolute top-0 left-0 bg-blue-500 text-white p-1 rounded-br-lg">
                  {index + 2}
                </div>
                {/* Store Name */}
                <div className="text-sm mb-2">{product.storeName}</div>
                <h3 className="text-lg font-semibold mb-2">
                  {/* Limit title length and add clickable expansion */}
                  <span
                    className={`cursor-pointer ${expandedProduct === index + 1 ? 'hover:underline' : ''}`}
                    onClick={() => setExpandedProduct(expandedProduct === index + 1 ? null : index + 1)}
                  >
                    {expandedProduct === index + 1 || product.title.length <= 15
                      ? product.title
                      : product.title.substring(0, 15) + '...'}
                  </span>
                </h3>
                {/* Expanded Product Title */}
                {expandedProduct === index + 1 && (
                  <div>
                    <p>{product.title}</p>
                  </div>
                )}
                <img src={product.image} alt={product.title} className="w-full h-32 object-cover mb-2" />
                <div className="flex items-center">
                  {/* Sale Price */}
                  <p className="text-sm mr-2">${product.salePrice}</p>
                  {/* Original Price (if available) */}
                  {product.originalPrice !== 'N/A' && (
                    <p className="text-sm line-through text-red-500">${product.originalPrice}</p>
                  )}
                </div>
                <p className="text-sm">{product.reviewScore} stars</p>
                <p className="text-sm">{product.reviewNumber} reviews</p>
                <p className="text-sm">
                  {/* Limit description length and add clickable expansion */}
                  <span
                    className={`cursor-pointer ${expandedProduct === index + 1 ? 'hover:underline' : ''}`}
                    onClick={() => setExpandedProduct(expandedProduct === index + 1 ? null : index + 1)}
                  >
                    {expandedProduct === index + 1 || product.description.length <= 30
                      ? product.description
                      : product.description.substring(0, 30) + '...'}
                  </span>
                </p>
                {/* Expanded Product Description */}
                {expandedProduct === index + 1 && (
                  <div>
                    <p>{product.description}</p>
                  </div>
                )}
                <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                  View on {product.storeName}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

/*
import Navbar from '../components/layout/NavBar';
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal, PromiseLikeOfReactNode } from 'react';
import { useRouter } from 'next/router';
import Sidebar from '@/components/results/SideBar';
import productData from './productData.json'

// Create an interface for the product object
interface ResultsProduct {
  url: string;
  image: string
  storeName: string;
  title: string;
  description: string[];
  originalPrice: string;
  salePrice: string;
  shippingInfo: string;
  reviewScore: string;
  reviewNumber: number | null;
  ECOscore: number;
}


interface ResultsPageProps {
  query: string;
}

const ResultsPage = () => {
    const router = useRouter();
    const { query, products } = router.query;

  // Parse the JSON data received from the query string
  const parsedProductsData: ResultsProduct[] = Array.isArray(products)
    ? (products as unknown as ResultsProduct[])
    : [];

  console.log(parsedProductsData);

    return (
      <div>
        <div className="container mx-auto p-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">
              Search results for... {query}
            </h1>
          </div>
          <div className="flex">
            <Sidebar />
            <div className="flex flex-wrap">
              {parsedProductsData.map((product: ResultsProduct, index: number) => (
                <div
                  key={index} // Since product.id is not provided, use index as the key
                  className={`w-1/3 p-4 ${
                    index === 0 ? 'bg-blue-500 text-white' : 'bg-white'
                  }`}
                >
                  {index === 0 && <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1">Top 1</div>}
                  <p className="text-sm">{product.storeName}</p>
                  {index > 0 && index < 11 && <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1">{`Top ${index + 1}`}</div>}
                  <h3 className="text-lg font-semibold mb-2">{product.title}</h3>

                  <p className="text-sm">{product.salePrice}</p>
                  <p className="text-sm strikethrough">{product.originalPrice}</p>
                  <p className="text-sm">{product.reviewScore} stars</p>
                  <p className="text-sm">{product.reviewNumber} reviews</p>

                  <p className="text-sm">{product.description}</p>
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">View on {product.storeName}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
};
  
export default ResultsPage;

*/