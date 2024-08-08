import { NextPage, GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import React, { useEffect, useState } from 'react';
import { useUser } from  '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/dist/client/router';
import { FaComment, FaFlag, FaTimes, FaExclamationTriangle ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo } from 'react-icons/fa';
import Link from 'next/link';
import tempProductData from "./productData.json"
import { fetchRankedProducts } from './api/retrieve2';
import { getSession } from '@auth0/nextjs-auth0';
import user from './api/retrieveuser';
import SearchForm from '@/components/form/SearchForm';
import FeedbackForm from '@/components/results/FeedbackForm';
import SideBar from '@/components/results/SideBar';
import dbConnect from '@/utils/db';
import User from '@/models/User';
import TestUser from '@/models/TestUser';
import ProductCard from '@/components/results/ProductCard';




interface Brand {
  name: string;
  link?: string; // Make the link property optional
}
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
  ingredients: string;
  ECOscore: number;
  reviewRatio: number;
}             
 
interface ResultsPageProps {
  productData: any;
  searchQuery: any;
  router: any;
  user: any;
  hasSidebar: any;

}


const brandData: Brand[] = [
  { name: 'Ancient Healings', link: '?ref=wcjqfepj'}

];



export const getServerSideProps = async (context: any) => {
  const session = await getSession(context.req, context.res);
  const user = session?.user;
  const { query } = context.query;

  const rawData = await fetchRankedProducts(user, query);
  // Convert the data to plain JSON objects
  const productData = rawData.map((product:any) => {
    // Exclude non-serializable properties like _id
    const { _id, createdAt, updatedAt, ...rest } = product.toObject(); // Assuming you are using Mongoose

    return rest;
  });
  //console.log(productData)
  //console.log(user)
  //console.log(productData)
  const userDB = process.env.PRODUCT_DB === 'TestProduct' ? TestUser : User;

  await dbConnect();
  const rawUserData = await userDB.findOne({
    email: user?.email,
  });

  if (!rawUserData) {
    return {
      props: {
        userData: [],
        user,
      },
    };
  }

  // Convert the MongoDB document into a plain object and exclude non-serializable properties
  const userObject = rawUserData.toObject();
  const { _id, createdAt, updatedAt, __v, ...rest } = userObject;

  // Wrap the sanitized user object into an array
  const userData = [{
    ...rest,
    _id: _id.toString() // Ensure _id is a string for serialization
  }];

  const hasSidebar = userData[0].planType == 'paid';
  console.log(userData[0].planType)

  return {
    props: {
      productData,
      hasSidebar,
    }
  };
};


const ResultsPage: NextPage<ResultsPageProps> = ({ productData, hasSidebar }) => {
  const router  = useRouter();
  const searchQuery: any = router.query.query

  console.log(productData)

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
      ingredients: product.ingredients,
      reviewScore: product.reviewScore,
      reviewNumber: product.reviewNumber,
      ECOscore: product.ECOscore,
      reviewRatio: product.reviewRatio,
    }));
  }

  const [expandedTitle, setExpandedTitle] = useState<number | null>(null);
  const [expandedDescription, setExpandedDescription] = useState<number | null>(null);
  const [expandedShippingInfo, setExpandedShippingInfo] = useState<number | null>(null);
  const [expandedIngredients, setExpandedIngredients] = useState<number | null>(null);




  const getAffiliate = (storeName: any) => {
    const affiliate = brandData.find((item) => item.name === storeName);
    return affiliate?.link || '';
  };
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

  const [filteredProducts, setFilteredProducts] = useState(parsedProductsData);

  const compileIngredientsAndDescriptions = (products: any[]) => {
    let compiledString = '';
    products.forEach((product: { ingredients: string; description: string; }) => {
      if (product.ingredients && (product.ingredients != undefined || product.ingredients != '')) {
        compiledString += product.ingredients.toLowerCase() + ' ';
      }
      if (product.description && (product.description != undefined || product.description != '')) {
        compiledString += product.description.toLowerCase() + ' ';
      }
    });
    return compiledString;
  };
  
  
  interface FiltersType {
    priceFilter: { min: number; max: number; };
    reviewRatioFilter: { min: number; max: number; };
    reviewScoreFilter: { min: number; max: number; };
    reviewNumberFilter: { min: number; max: number; };
  }
  interface SidebarProps {
    onFiltersChange: (filters: FiltersType, selectedIngredients?: Set<string>) => void;
  }

  const applyFilters = (filters: FiltersType, selectedIngredients?: Set<string>) => {
    const { priceFilter, reviewRatioFilter, reviewScoreFilter, reviewNumberFilter } = filters;
  
    const newFilteredProducts = parsedProductsData.filter((product) => {
      let ingredientsMatch = true; // Default to true if no ingredients filter is applied
  
      if (selectedIngredients) {
        const productIngredients = product.ingredients?.toLowerCase() + product.description.toLowerCase();
        ingredientsMatch = Array.from(selectedIngredients).every(ingredient =>
          productIngredients.includes(ingredient.toLowerCase())
        );
      }
  
      return ingredientsMatch &&
        (isNaN(product.salePrice) || (product.salePrice >= priceFilter.min && product.salePrice <= priceFilter.max)) &&
        (isNaN(product.reviewRatio) || (product.reviewRatio >= reviewRatioFilter.min && product.reviewRatio <= reviewRatioFilter.max)) &&
        (isNaN(product.reviewScore) || (product.reviewScore >= reviewScoreFilter.min && product.reviewScore <= reviewScoreFilter.max)) &&
        (isNaN(product.reviewNumber) || (product.reviewNumber >= reviewNumberFilter.min && product.reviewNumber <= reviewNumberFilter.max));
    });
  
    setFilteredProducts(newFilteredProducts);
  };
  


  useEffect(() => {
    applyFilters({
      priceFilter: { min: 0, max: Infinity },
      reviewRatioFilter: { min: 0, max: Infinity },
      reviewScoreFilter: { min: 0, max: Infinity },
      reviewNumberFilter: { min: 0, max: Infinity }
    }, new Set<string>()); // Pass an empty set for ingredients
  }, []);


  const compiledIngredientsDescriptions = compileIngredientsAndDescriptions(filteredProducts);

  const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);
  const [selectedProductForFeedback, setSelectedProductForFeedback] = useState(null);
    // Add a new state to control the overlay visibility
const [showOverlay, setShowOverlay] = useState(false);

    // Modify openFeedbackForm to set the overlay
    const openFeedbackForm = (product: any) => {
      setSelectedProductForFeedback(product);
      setIsFeedbackFormOpen(true);
      setShowOverlay(true); // Show the overlay when the feedback form is open
    };



    // Modify setIsFeedbackFormOpen to hide the overlay
    const closeFeedbackForm = () => {
      setIsFeedbackFormOpen(false);
      setShowOverlay(false); // Hide the overlay when the feedback form is closed
    };
  const gridClasses = "md:grid-cols-3"; // Grid setup for desktop
  const productCardClasses = "p-4 bg-white border rounded-lg mb-4 relative"; // Base product card styling

  const gridClass = hasSidebar ? 'md:grid-cols-3' : 'md:grid-cols-4'; // Adjust grid columns based on sidebar visibility


  if (filteredProducts.length === 0) {
    return (
    <div className="container mx-auto p-4">
      <br></br><br></br><br></br><br></br>
      <div className="flex flex-wrap">


        <br></br><br></br><br></br><br></br>
        <div className="flex items-center text-lg mt-4 mb-4">
        <h1 className="text-2xl font-bold">No products found for "{searchQuery}"</h1><br></br>
        
        <SearchForm></SearchForm>

        {hasSidebar && (
              <div className="w-full">
                <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions} />
              </div>
            )}
          </div>

      </div>
      <p className="text-left text-lg text-gray-600 p-2">
            <i>Click <b><Link href="/catalog">here</Link> </b> to go back to our catalog!</i>
          </p>
    </div>
  )


  }else {
  return (

    <div className="container mx-auto p-4">

      <br></br><br></br><br></br><br></br>


        <div className="flex flex-wrap">


          {/* Product Cards */}
          <div>
          <h1 className="text-2xl font-bold mt-4 mb-4 my-4">Search results for... {searchQuery}</h1>
            <div className="flex items-center text-lg mt-4 mb-4">
              <span className="text-lg mr-1">
                <FaInfoCircle className="mr-1 text-red-400" /> 
              </span>
              <i>
                <p className='p-1 rounded-lg text-red-400'>
                  Shop at your own caution and risk. Not all data is guaranteed to be 100% accurate.
                </p>
              </i>
            </div>
            <br></br>
            <SearchForm></SearchForm><br></br>

          <p className="text-left text-lg text-gray-600 p-2">
            <i>Click <b><Link href="/catalog">here</Link> </b> to go back to our catalog!</i>
          </p>

          <br></br><br></br>
          {hasSidebar && (
            <div className="w-full">
                      <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions} />
            </div>
          )}
              <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredProducts.slice(0).map((product: ResultsProduct, index: number) => (

                    
                    <div key={index} className="bg-white border rounded-lg mb-3 relative product-card m-4">


                      <button 
                        onClick={() => openFeedbackForm(product)}
                        className="absolute top-0 right-0 p-2 z-10" // Add a z-index here if necessary
                      >
                        <FaFlag />
                      </button>
                      {showOverlay && (
                        <div className="overlay fixed inset-0 bg-gray-600 bg-opacity-50 z-40 p-10" />
                      )}
                          {selectedProductForFeedback === product && isFeedbackFormOpen && (
                            <div className="modal fixed inset-0 z-50 flex justify-center items-center">
                              <div className="bg-white p-5 rounded-lg shadow-lg relative">
                                <button onClick={closeFeedbackForm} className="absolute top-0 right-0 p-2">
                                  <FaTimes />
                                </button>
                                <FeedbackForm product={product} closeForm={closeFeedbackForm} />
                              </div>
                            </div>
                          )}

                      <Link target="_blank" href={extractDomain(product.url) + getAffiliate(product.storeName)}>
                        <h3 className="text-xl font-semibold mb-2 ml-4">
                          {product.storeName}
                          {/*{getLogoForStore(product.storeName) !== null && (
                            <img
                              src={getLogoForStore(product.storeName) as string}
                              alt={`${product.storeName} Logo`}
                              className="inline-block ml-2 w-8 h-8"
                            />
                          )}*/}
                        </h3>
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
                      {hasSidebar && (

                      <div className="flex items-center text-sm mb-2">

                        <span className="mr-1 text-green-500">
                          <FaLeaf></FaLeaf>
                        </span>
                        <p className="text-green relative">
                          <ProductCard  product={product} />
                         </p>
                      
                      </div>
                      )}
                    
                    <br></br>
                      <div className="flex items-center">
                      {product.salePrice !== 0 && (
                      <p className="text-3xl text-black-500 font-bold mr-2">${product.salePrice}</p>
                      )}
    
                      {product.originalPrice !=  0 && (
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

                      {product.description != null && (

                      <p className="text-sm">
                      <div className="flex items-left text-sm mb-2">
                      <span className="text-sm mr-1">
                        <FaInfoCircle></FaInfoCircle>
                      </span>
                      <span
                        className={`cursor-pointer ${expandedDescription === index + 1 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedDescription(expandedDescription === index + 1 ? null : index + 1)}
                      >

                        {expandedDescription === index + 1 || product.description.length <= 30 ? (
                          product.description
                        ) : (
                          <>
                            {product.description.substring(0, 20)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                      </div>
                      </p>
                      )}

                      {/**Ingredients for Product*/}
                      {product.ingredients && (
                        <p className="text-sm">
                        <div className="flex items-left text-sm mb-2">
                          <span className="text-sm mr-1">
                          <FaList></FaList>
                          </span>
                        <span
                          className={`cursor-pointer ${expandedIngredients === index + 1 ? 'hover:underline' : ''}`}
                          onClick={() => setExpandedIngredients(expandedIngredients === index + 1 ? null : index + 1)}
                        >
                          {expandedIngredients === index + 1 || product.ingredients.length <= 30 ? (
                            product.ingredients
                          ) : (
                            <>
                              {product.ingredients.substring(0, 20)}...
                              <span className="text-blue-500"> [Expand]</span>
                            </>
                          )}
                        </span>
                        </div>
                      </p>
                      )}

                      <div className="flex items-left text-sm mb-2">
                          <span className="text-sm mr-1">
                          <FaShippingFast className="mr-1 text-green-500" /> 
                          </span>

                      <span
                        className={`cursor-pointer ${expandedShippingInfo === index + 1 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedShippingInfo(expandedShippingInfo === index + 1 ? null : index + 1)}
                      >
                        {expandedShippingInfo === index + 1 ? (
                          product.shippingInfo
                        ) : (
                          <>
                            {product.shippingInfo.substring(0, 30)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                      </div>

                    <br></br>
                    <br></br>
                      <a href={product.url + getAffiliate(product.storeName)} target="_blank" rel="noopener noreferrer" className="text-blue-500">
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




{/* Top Product 
                <div className="mb-8">
                  <div className="relative">
                    <div className="w-full p-4 bg-white border rounded-lg mb-4 round">
                      <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1 rounded-br-lg">
                        #1
                      </div>
                      <button 
                          onClick={() => openFeedbackForm(filteredProducts[0])}
                          className="absolute top-0 right-0 p-2 z-10" // Add a z-index here if necessary
                        >
                          <FaFlag />
                        </button>
                        {showOverlay && (
                          <div className="overlay fixed inset-0 bg-gray-600 bg-opacity-50 z-40" />
                        )}
                            {selectedProductForFeedback === filteredProducts[0] && isFeedbackFormOpen && (
                              <div className="modal fixed inset-0 z-50 flex justify-center items-center">
                                <div className="bg-white p-5 rounded-lg shadow-lg relative">
                                  <button onClick={closeFeedbackForm} className="absolute top-0 right-0 p-2">
                                    <FaTimes />
                                  </button>
                                  <FeedbackForm product={filteredProducts[0]} closeForm={closeFeedbackForm} />
                                </div>
                              </div>
                            )}
                      <Link target="_blank" href={extractDomain(filteredProducts[0].url)}>
                        <h3 className="text-xl font-semibold mb-2 ml-4">
                          {filteredProducts[0].storeName}
                          {/*
                          {getLogoForStore(filteredProducts[0].storeName) !== null && (
                            <img
                              src={getLogoForStore(filteredProducts[0].storeName) as string}
                              alt={`${filteredProducts[0].storeName} Logo`}
                              className="inline-block ml-2 w-8 h-8"
                            />
                          )}
                          
                        </h3>
                      </Link>
                      <h3 className="text-lg font-semibold mb-2">
                        <span
                          className={`cursor-pointer ${expandedTitle === 0 ? 'hover:underline' : ''}`}
                          onClick={() => setExpandedTitle(expandedTitle === 0 ? null : 0)}
                        >
                          {expandedTitle === 0 || filteredProducts[0].title.length <= 15 ? (
                            filteredProducts[0].title
                          ) : (
                            <>
                              {filteredProducts[0].title.substring(0, 25)}...
                              <span className="text-blue-500"> [Expand]</span>
                            </>
                          )}
                        </span>
                      </h3>

                      <img src={filteredProducts[0].image} alt={filteredProducts[0].title} className="w-full h-64 object-cover mb-2" />
                      {/*
                      <div className="flex items-center text-sm mb-2">
                        <span className="mr-1 text-green-500">
                          <FaLeaf></FaLeaf>
                        </span>
                        <p className="text-green relative">
                          {filteredProducts[0].ECOscore}
                          <span className="hover-text">ECOscore</span>
                        </p>
                      </div><br></br>
                      

                            
                      <div className="flex items-center">
                      {filteredProducts[0].salePrice !== 0 && (
    
                        <p className="text-3xl text-green-500 font-bold mr-2">${filteredProducts[0].salePrice}</p>
                      )} 
                      {filteredProducts[0].originalPrice !== 0 && (
                        <p className="text-sm line-through text-red-500">${filteredProducts[0].originalPrice}</p>
                      )}
                      </div>
                      {filteredProducts[0].reviewNumber != null && (

                      <div className="flex items-center text-sm mb-2">
                        <span className="mr-1 text-yellow-500">
                          <FaPercent />
                        </span>
                        <p className="text-yellow relative">
                          {filteredProducts[0].reviewRatio}
                          <span className="hover-text-2">Our Relative Review Score - Higher=Better</span>
                        </p>
                      </div>
                      )}
                      {filteredProducts[0].reviewScore != null && (
                        <div className="flex items-center text-sm mb-2">
                          {calculateStarRating(filteredProducts[0].reviewScore)} 
                          ({filteredProducts[0].reviewScore}) 
                        </div>
                      )}

                      <div className="flex items-center text-sm mb-2">
    
                        {filteredProducts[0].reviewNumber != null  && (
                          <div className="flex items-center text-sm mb-2">
                            <FaUser className="mr-1 text-blue-500" /> 
                            <span className="font-bold">{filteredProducts[0].reviewNumber}</span> 
                            <span className="ml-2 italic">
                              <a href={filteredProducts[0].url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                                Reviews
                              </a>
                            </span>
                          </div>
                        )}
                        

                        </div>    
                
                        <p className="text-sm">
                        <div className="flex items-left text-sm mb-2">
                        <span className="text-sm mr-1">
                          <FaInfoCircle/>
                        </span>

                          <span
                            className={`cursor-pointer ${expandedDescription === 0 ? 'hover:underline' : ''}`}
                            onClick={() => setExpandedDescription(expandedDescription === 0 ? null : 0)}
                          >
                            {expandedDescription === 0 || filteredProducts[0].description.length <= 30 ? (
                              filteredProducts[0].description
                            ) : (
                              <>
                                {filteredProducts[0].description.substring(0, 30)}...
                                <span className="text-blue-500"> [Expand]</span>
                              </>
                            )}
                          </span>
                        </div>
                      </p>
                        
                      <p className="text-sm">
                      <div className="flex items-left text-sm mb-2">
                        <span className="text-sm mr-1">
                        <FaList className="mr-1" />
                        </span>
                      <span
                        className={`cursor-pointer ${expandedIngredients === 0 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedIngredients(expandedIngredients === 0 ? null : 0)}
                      >
                        {expandedIngredients === 0 || filteredProducts[0].ingredients?.length <= 30 ? (
                          filteredProducts[0].ingredients
                        ) : (
                          <>
                            {filteredProducts[0].ingredients?.substring(0, 30)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                      </div>
                    </p>


                      <div className="flex items-left text-sm mb-2">
                        <span className="text-sm mr-1">
                          <FaShippingFast className="mr-1 text-green-500" />
                        </span>
                        <span
                        className={`cursor-pointer ${expandedShippingInfo === 0 ? 'hover:underline' : ''}`}
                        onClick={() => setExpandedShippingInfo(expandedShippingInfo === 0 ? null : 0)}
                      >
                        {expandedShippingInfo === 0 || filteredProducts[0].shippingInfo?.length <= 20 ? (
                          filteredProducts[0].shippingInfo
                        ) : (
                          <>
                            {filteredProducts[0].shippingInfo.substring(0, 30)}...
                            <span className="text-blue-500"> [Expand]</span>
                          </>
                        )}
                      </span>
                      </div>
                  
                      <br></br>
                      <br></br>

                      <a href={filteredProducts[0].url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                        View on {filteredProducts[0].storeName}
                      </a>
                    </div>
                  </div>
                </div>*/}