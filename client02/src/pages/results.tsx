import { NextPage, GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import React, { useEffect, useState } from 'react';
import { useUser } from  '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/dist/client/router';
import { FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree } from 'react-icons/fa';
import Link from 'next/link';
import tempProductData from "./productData.json"
import { fetchRankedProducts } from './api/retrieve2';
import { getSession } from '@auth0/nextjs-auth0';
import user from './api/retrieveuser';
import SearchForm from '@/components/form/SearchForm';

// Create an interface for the product object
interface ResultsProduct {
  url: string;
  image: string;
  storeName: string;
  title: string; 
  description: string;
  originalPrice: number;
  salePrice: number;
  shippingInfo: string;
  reviewScore: number;
  reviewNumber: number;
  ECOscore: number;
  reviewRatio: number;
}             
 
interface ResultsPageProps {
  productData: any;
  searchQuery: any;
  router: any;
  user: any;

}




export const getServerSideProps = async () => {
  const rawData = await fetchRankedProducts();
  // Convert the data to plain JSON objects
  const productData = rawData.map((product:any) => {
    // Exclude non-serializable properties like _id
    const { _id, createdAt, updatedAt, ...rest } = product.toObject(); // Assuming you are using Mongoose

    return rest;
  });
  //console.log(productData)

  return {
    props: {
      productData,
    }
  };
};


const ResultsPage: NextPage<ResultsPageProps> = ({productData}) => { //productData, searchQuery, router
  const router  = useRouter();
  const searchQuery: any = router.query.query
  //productData = JSON.stringify(productData)
  console.log(productData)
  //const productData: ResultsProduct[] = []; // Fetch and process your data here based on the query.
  //productData = router.query.productData
  //? JSON.parse(router.query.productData as string)
  //: [];
  //if(!router){
  //  productData = tempProductData;
  //  return
  //}

  // Parse the product data from the query parameter
  let parsedProductsData: ResultsProduct[] = [];
  
  if (productData && Array.isArray(productData)) {
    parsedProductsData = productData.map((product: any) => ({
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
      reviewRatio: product.reviewRatio,
    }));
  }

  const [expandedTitle, setExpandedTitle] = useState<number | null>(null);
  const [expandedDescription, setExpandedDescription] = useState<number | null>(null);
  const [expandedShippingInfo, setExpandedShippingInfo] = useState<number | null>(null);
  
  function calculateStarRating(reviewScore: any) {
    const roundedRating = Math.floor(reviewScore);
    const starElements = [];
  
    for (let i = 0; i < roundedRating; i++) {
      starElements.push(
        <FaStar key={i} className="mr-1 text-yellow-400" />
      );
    }
  
    return starElements;
  }


  // Function to extract domain from a URL
  const extractDomain = (url:any) => {
    try {
      const domain = new URL(url).hostname;
      return "https://" + domain.split('/')[0]; // Get the first part of the domain
    } catch (error) {
      console.error(`Error extracting domain from URL: ${url}`, error);
      return 'Unknown';
    }
  };

  if (!productData || productData.length==0) {
    return (
      <div className="container mx-auto p-4">
        
        <br></br><br></br><br></br><br></br>
        <h1 className="text-2xl font-bold">No products found for "{searchQuery}"</h1><br></br>

        <SearchForm></SearchForm>
      </div>
    );
  } else{

  return (

    <div className="container mx-auto p-4">

      <br></br><br></br><br></br><br></br>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Search results for... {searchQuery}</h1>
      </div>
      <div className="flex">
        {/* Product Cards */}
        <div className="w-3/4">
        <i><p className='p-1 rounded-lg text-gray'>(PLEASE shop at your own caution, 95% of these are amazing products, but we are YET to add materials and ingredients list filtering and data, so double check the ingredients on certain sites like Seek BAMBOO, ZWO, OSEA and sites that aren't specifically organic and natural - watch out for sodium benzoate, some seed oils(jojoba isn't terrible), harmful chlorines, fluoride (most will say it in the title, so be wary), and more)</p>
        </i>
        <br></br>
        <SearchForm></SearchForm>
        <br></br><br></br>

            <div>
            {/* Top Product */}
            <div className="mb-8">
              <div className="relative">
                <div className="w-full p-4 bg-white border rounded-lg mb-4">
                  <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1 rounded-br-lg">
                    #1
                  </div>
                  <Link target="_blank" href={extractDomain(parsedProductsData[0].url)}>
                    <h3 className="text-xl font-semibold mb-2 ml-4">{parsedProductsData[0].storeName}</h3> 

                  </Link>
                  <h3 className="text-lg font-semibold mb-2">
                    <span
                      className={`cursor-pointer ${expandedTitle === 0 ? 'hover:underline' : ''}`}
                      onClick={() => setExpandedTitle(expandedTitle === 0 ? null : 0)}
                    >
                      {expandedTitle === 0 || parsedProductsData[0].title.length <= 15 ? (
                        parsedProductsData[0].title
                      ) : (
                        <>
                          {parsedProductsData[0].title.substring(0, 25)}...
                          <span className="text-blue-500"> [Expand]</span>
                        </>
                      )}
                    </span>
                  </h3>

                  <img src={parsedProductsData[0].image} alt={parsedProductsData[0].title} className="w-full h-64 object-cover mb-2" />
                  
                  <div className="flex items-center text-sm mb-2">
                    <span className="mr-1 text-green-500">
                      <FaLeaf></FaLeaf>
                    </span>
                    <p className="text-green relative">
                      {parsedProductsData[0].ECOscore}
                      <span className="hover-text">ECOscore</span>
                    </p>
                  </div><br></br>

                        
                  <div className="flex items-center">
                  {parsedProductsData[0].salePrice !== 0 && (
 
                    <p className="text-3xl text-green-500 font-bold mr-2">${parsedProductsData[0].salePrice}</p>
                  )} 
                    {parsedProductsData[0].originalPrice !== 0 && (
                      <p className="text-sm line-through text-red-500">${parsedProductsData[0].originalPrice}</p>
                    )}
                  </div>
                  {parsedProductsData[0].reviewNumber != null && (

                  <div className="flex items-center text-sm mb-2">
                    <span className="mr-1 text-yellow-500">
                      <FaPercent />
                    </span>
                    <p className="text-yellow relative">
                      {parsedProductsData[0].reviewRatio}
                      <span className="hover-text-2">Our Relative Review Score - Higher=Better</span>
                    </p>
                  </div>
                  )}
                  {parsedProductsData[0].reviewScore != null && (
                    <div className="flex items-center text-sm mb-2">
                      {calculateStarRating(parsedProductsData[0].reviewScore)} 
                      ({parsedProductsData[0].reviewScore}) 
                    </div>
                  )}

                  <div className="flex items-center text-sm mb-2">
 
                    {parsedProductsData[0].reviewNumber != null && (
                      <div className="flex items-center text-sm mb-2">
                        <FaUser className="mr-1 text-blue-500" /> {/* Adjust styling as needed */}
                        <span className="font-bold">{parsedProductsData[0].reviewNumber}</span> 
                        <span className="ml-2 italic">
                          <a href={parsedProductsData[0].url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                            Reviews
                          </a>
                        </span>
                      </div>
                    )}
                    

                    </div>                  
                    <p className="text-sm">
                    <FaInfoCircle className="mr-1" />
                    <span
                      className={`cursor-pointer ${expandedDescription === 0 ? 'hover:underline' : ''}`}
                      onClick={() => setExpandedDescription(expandedDescription === 0 ? null : 0)}
                    >
                      {expandedDescription === 0 || parsedProductsData[0].description.length <= 30 ? (
                        parsedProductsData[0].description
                      ) : (
                        <>
                          {parsedProductsData[0].description.substring(0, 30)}...
                          <span className="text-blue-500"> [Expand]</span>
                        </>
                      )}
                    </span>
                  </p>

                  <span
                    className={`cursor-pointer ${expandedShippingInfo === 0 ? 'hover:underline' : ''}`}
                    onClick={() => setExpandedShippingInfo(expandedShippingInfo === 0 ? null : 0)}
                  >
                    {expandedShippingInfo === 0 ? (
                      <>
                        <FaShippingFast className="mr-1 text-green-500" />
                        {parsedProductsData[0].shippingInfo}
                      </>
                    ) : (
                      <>
                        <FaShippingFast className="mr-1 text-green-500" />
                        {parsedProductsData[0].shippingInfo.substring(0, 30)}...
                        <span className="text-blue-500"> [Expand]</span>
                      </>
                    )}
                  </span>

                  <br></br>
                  <br></br>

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
                    className={`w-1/3 p-4 bg-white border rounded-lg mb-4 relative ${
                      index === 0 ? 'bg-white text-silver' : index === 1 ? 'bg-white text-bronze' : ''
                    }`}
                  >
                    <div className={`absolute top-0 left-0 p-1 rounded-br-lg text-white ${
                      index === 0 ? 'bg-silver' : index === 1 ? 'bg-bronze' : 'bg-blue-500'
                    }`}>
                      #{index + 2}
                    </div>
                    <Link target="_blank" href={extractDomain(product.url)}>
                      <h3 className="text-sm mb-2 ml-5">{product.storeName}</h3> 
                    </Link>

                    <h3 className="text-lg font-semibold mb-2">
                      <span
                        className={`cursor-pointer ${expandedTitle === index + 1 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedTitle(expandedTitle === index + 1 ? null : index + 1)}
                      >
                        {expandedTitle === index + 1 || product.title.length <= 25 ? (
                          product.title
                        ) : (
                          <>
                            {product.title.substring(0, 25)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                    </h3>

                    <img src={product.image} alt={product.title} className="w-full h-32 object-cover mb-2" />
                    <div className="flex items-center text-sm mb-2">
                    <span className="mr-1 text-green-500">
                      <FaLeaf></FaLeaf>
                    </span>
                    <p className="text-green relative">
                      {product.ECOscore}
                      <span className="hover-text">ECOscore</span>
                    </p>
                    </div><br></br>
                    <div className="flex items-center">
                    {product.originalPrice !== 0 && (
                    <p className="text-3xl text-black-500 font-bold mr-2">${product.salePrice}</p>
                    )}
  
                    {product.originalPrice !==  0 && (
                        <p className="text-sm line-through text-red-500">${product.originalPrice}</p>
                      )}

                    </div>
                    {product.reviewRatio != null && (

                      <div className="flex items-center text-sm mb-2">
                      <span className="mr-1 text-yellow-500">
                        <FaPercent />
                      </span>
                      <p className="text-yellow relative">
                        {product.reviewRatio}
                        <span className="hover-text-2">Our Relative Review Score - Higher=Better</span>
                      </p>
                      </div>
                     )}
                    {product.reviewScore != null && (
                      <div className="flex items-center text-sm mb-2">
                        {calculateStarRating(product.reviewScore)} 
                        ({product.reviewScore}) 
                      </div>
                    )}
                    {product.reviewNumber != null && (
                      <div className="flex items-center text-sm mb-2">
                      <FaUser className="mr-1 text-blue-500" /> {/* Adjust styling as needed */}
                      <span className="font-bold">{product.reviewNumber}</span> 
                      <span className="ml-2 italic">
                        <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                          Reviews
                        </a>
                      </span>
                    </div>
                    )}

                    <p className="text-sm">
                    <span
                      className={`cursor-pointer ${expandedDescription === index + 1 ? 'hover:underline' : ''}`}
                      onClick={() => setExpandedDescription(expandedDescription === index + 1 ? null : index + 1)}
                    >
                      {expandedDescription === index + 1 || product.description.length <= 30 ? (
                        product.description
                      ) : (
                        <>
                          {product.description.substring(0, 30)}...
                          <span className="text-blue-500"> [Expand]</span>
                        </>
                      )}
                    </span>
                    </p>

                    <span
                      className={`cursor-pointer ${expandedShippingInfo === index + 1 ? 'hover:underline' : ''}`}
                      onClick={() => setExpandedShippingInfo(expandedShippingInfo === index + 1 ? null : index + 1)}
                    >
                      {expandedShippingInfo === index + 1 ? (
                        product.shippingInfo
                      ) : (
                        <>
                          <FaShippingFast className="mr-1 text-green-500" /> 
                          {product.shippingInfo.substring(0, 30)}...
                          <span className="text-blue-500"> [Expand]</span>
                        </>
                      )}
                    </span>

                  <br></br>
                  <br></br>
                    <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                      View on {product.storeName}
                    </a>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </div>
  ); 
  }
};


export default ResultsPage;


