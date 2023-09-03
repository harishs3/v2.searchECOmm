'use client'

import { NextPage } from 'next';
import Sidebar from '@/components/results/SideBar';
//import productData from './productData.json'
import React, { useEffect, useState } from 'react';
import { useUser } from  '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/dist/client/router';
//import { fetchRankedProducts } from './api/retrieve';
import { FaInfoCircle, FaStar, FaShippingFast } from 'react-icons/fa';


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
}             
 
export const ResultsPage: NextPage = () => {

  const { user } = useUser()
  console.log(user)

  const router = useRouter();

  // Parse the product data from the query parameter
  const productData = router.query.productData
    ? JSON.parse(router.query.productData as string)
    : [];
  console.log(productData)
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);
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
    }));
  }

  const [expandedTitle, setExpandedTitle] = useState<number | null>(null);
  const [expandedDescription, setExpandedDescription] = useState<number | null>(null);
  const [expandedShippingInfo, setExpandedShippingInfo] = useState<number | null>(null);

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Search results for... {}</h1>
      </div>
      <div className="flex">

        {/* Product Cards */}
        <div className="w-3/4">
            <div>
            {/* Top Product */}
            <div className="mb-8">
              <div className="relative">
                <div className="w-full p-4 bg-white border rounded-lg mb-4">
                  <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1 rounded-br-lg">
                    #1
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{parsedProductsData[0].storeName}</h3>
                  <h3 className="text-lg font-semibold mb-2">
                    <span
                      className={`cursor-pointer ${expandedTitle === 0 ? 'hover:underline' : ''}`}
                      onClick={() => setExpandedTitle(expandedTitle === 0 ? null : 0)}
                    >
                      {expandedTitle === 0 || parsedProductsData[0].title.length <= 15 ? (
                        parsedProductsData[0].title
                      ) : (
                        <>
                          {parsedProductsData[0].title.substring(0, 15)}...
                          <span className="text-blue-500"> [Expand]</span>
                        </>
                      )}
                    </span>
                  </h3>
                  {expandedTitle === 0 && (
                    <div>
                      <p>{parsedProductsData[0].title}</p>
                    </div>
                  )}
                  <img src={parsedProductsData[0].image} alt={parsedProductsData[0].title} className="w-full h-64 object-cover mb-2" />
                  <div className="flex items-center">
                    <p className="text-2xl text-green-500 font-bold mr-2">${parsedProductsData[0].salePrice}</p>
                    {parsedProductsData[0].originalPrice !== 0 && (
                      <p className="text-sm line-through text-red-500">${parsedProductsData[0].originalPrice}</p>
                    )}
                  </div>
                  <p className="text-sm">{parsedProductsData[0].reviewScore} stars</p>
                  <p className="text-sm">{parsedProductsData[0].reviewNumber} reviews</p>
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
                  {expandedDescription === 0 && (
                    <div>
                      <p>{parsedProductsData[0].description}</p>
                    </div>
                  )}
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
                  {expandedShippingInfo === 0 && (
                    <div>
                      <p>{parsedProductsData[0].shippingInfo}</p>
                    </div>
                  )}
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
                    <div className="text-sm mb-2">{product.storeName}</div>
                    <h3 className="text-lg font-semibold mb-2">
                      <span
                        className={`cursor-pointer ${expandedTitle === index + 1 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedTitle(expandedTitle === index + 1 ? null : index + 1)}
                      >
                        {expandedTitle === index + 1 || product.title.length <= 15 ? (
                          product.title
                        ) : (
                          <>
                            {product.title.substring(0, 15)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                    </h3>
                    {expandedProduct === index + 1 && (
                      <div>
                        <p>{product.title}</p>
                      </div>
                    )}
                    <img src={product.image} alt={product.title} className="w-full h-32 object-cover mb-2" />
                    <div className="flex items-center">
                      <p className="text-sm mr-2">${product.salePrice}</p>
                      {product.originalPrice !== 0 && (
                        <p className="text-sm line-through text-red-500">${product.originalPrice}</p>
                      )}
                    </div>
                    <div className="flex items-center text-sm mb-2">
                      <FaStar className="mr-1 text-yellow-400" />
                      {product.reviewScore} stars
                    </div>
                    <div className="flex items-center text-sm mb-2">
                      {product.reviewNumber} reviews
                    </div>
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
                    {expandedProduct === index + 1 && (
                      <div>
                        <p>{product.description}</p>
                      </div>
                    )}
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
                    {expandedProduct === index + 1 && (
                      <div>
                        <p>{product.shippingInfo}</p>
                      </div>
                    )}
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
};

export default ResultsPage;

  /*
  // const [parsedProductsData, setparsedProductsData] = useState<ResultsProduct[]>([]);
  
  let parsedProductsData: ResultsProduct[] = []
  // Immediately fetch data and update state
  const fetchData = async () => {
  //(async () => {
    try {
      console.log('Going to fetch data');
      const productData = await fetchRankedProducts();
      let parsedData: ResultsProduct[] = []
      if (productData) {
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
        }));
        //console.log(parsedData)

      }
      return parsedProductsData
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(true); // Data fetching complete even in case of error
    }
  }
  //})();
// Call fetchData and handle the resolved value
//console.log(parsedProductsData.length)
let functionHasRun = false

fetchData()
  .then((parsedProductsData) => {
    // Use parsedData here
    console.log(parsedProductsData);
    console.log(parsedProductsData?.length)
    setLoading(false); // Data fetching complete
    functionHasRun = true
  })
  .catch((error) => {
    // Handle the error here
    console.error('Error:', error);
  });

  if (!functionHasRun)
  */
  
 