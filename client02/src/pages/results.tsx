import { NextPage, GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import React, { useEffect, useState } from 'react';
import { useUser } from  '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/dist/client/router';
import { FaComment, FaFlag, FaTimes, FaExclamationTriangle ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaFilter } from 'react-icons/fa';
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
  let user = session?.user || null;

  const { query } = context.query;

  const rawData = await fetchRankedProducts(user, query);
  // Convert the data to plain JSON objects
  const productData = rawData.map((product:any) => {
    // Exclude non-serializable properties like _id
    const { _id, createdAt, updatedAt, ...rest } = product.toObject(); // Assuming you are using Mongoose

    return rest;
  });
  //console.log(user)
  //console.log(productData)
  const userDB = process.env.PRODUCT_DB === 'TestProduct' ? TestUser : User;

  await dbConnect();
  let rawUserData = await userDB.findOne({
    email: user?.email,
  });
  let hasSidebar;

  if (rawUserData) {
    const userObject = rawUserData?.toObject();
    const { _id, createdAt, updatedAt, __v, ...rest } = userObject;
  
    // Wrap the sanitized user object into an array
    const userData = [{
      ...rest,
      _id: _id.toString() // Ensure _id is a string for serialization
    }];
  
    hasSidebar = true //userData[0].planType == 'paid';
    console.log(userData[0].planType)
  }else{
    hasSidebar=false;
  }

  // Convert the MongoDB document into a plain object and exclude non-serializable properties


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

    const [isFilterVisible, setIsFilterVisible] = useState(false);

    const toggleFilter = () => {
      setIsFilterVisible(!isFilterVisible);
    };
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  
    // Effect to handle resizing and sidebar visibility
    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth < 900) {
          setIsFilterVisible(true);
          setIsSidebarVisible(false);

        } else {
          setIsSidebarVisible(true);
          setIsFilterVisible(false);
        }
      };
  
      window.addEventListener('resize', handleResize);
      handleResize();
  
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    //ss
  if (filteredProducts.length === 0) {
    return (
      <div className="results-container mx-auto p-4">

      <br></br><br></br><br></br><br></br>


        

      <div className='results-top items-center text-center'>
        <h1 className="text-2xl search-text font-bold mt-4 mb-14 my-4">Search results for... {searchQuery}</h1>

        <Link href="/catalog" className="catalogButton mt-6 px-6 py-2 text-white rounded-lg shadow">
            View Our Catalog
          </Link>
          <br></br> <br></br> <br></br>


      </div>

      <div className='text-center flex flex-wrap'>
        <p className='number-products text-2xl text-gray-500 p-4'><b className='text-green'>0</b> products found for "{searchQuery}".</p>
      </div>
      <button className={`filter-button ${!isSidebarVisible ? 'show' : 'hide'}`} onClick={toggleFilter}>
        <FaFilter />
      </button>

      <div className="flex flex-row">
        <div className={`sidebar2 w-1/5 flex ${isSidebarVisible ? 'visible' : 'hidden'}`}>
          <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions}  hasSidebar={hasSidebar}/>
        </div>
            
        <div className={`filter-popup w-1/4 ${!isFilterVisible ? 'filter-open' : 'filter-close'}`}>
        <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions} hasSidebar={hasSidebar}/>
        </div>



      </div>

    </div>
  )


  }else {
  return (   
    <div className="results-container mx-auto p-4">

    <br></br><br></br><br></br><br></br>


      


    <div className='results-top items-center text-center'>
      <h1 className="text-2xl search-text font-bold mt-4 mb-14 my-4">Search results for... {searchQuery}</h1>

      <Link href="/catalog" className="catalogButton mt-6 px-6 py-2 text-white rounded-lg shadow">
          View Our Catalog
        </Link>
        <br></br> <br></br> <br></br>


    </div>
    
    <div className='text-center flex flex-wrap'>
      <p className='number-products text-2xl text-gray-500 p-4'><b className='text-green'>{productData.length}</b> products found for "{searchQuery}".</p>
    </div>
    <button className={`filter-button ${!isSidebarVisible ? 'show' : 'hide'}`} onClick={toggleFilter}>
      <FaFilter />
    </button>

    <div className="flex flex-row">
      <div className={`sidebar2 w-1/5 flex ${isSidebarVisible ? 'visible' : 'hidden'}`}>
        <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions}  hasSidebar={hasSidebar}/>
      </div>
          
      <div className={`filter-popup w-1/4 ${!isFilterVisible ? 'filter-open' : 'filter-close'}`}>
       <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions} hasSidebar={hasSidebar}/>
      </div>


      <div className={`product-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${isSidebarVisible ? 'three-fourths' : 'full-width'}`}>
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
            <img src={product.image} alt={product.title} className="w-full h-32 object-cover mb-2" />


          <h3 className="product-title text-lg font-semibold mb-2">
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
          <Link target="_blank" href={extractDomain(product.url) + getAffiliate(product.storeName)}>
            <h3 className="text-sm font-semibold mb-2">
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

          {hasSidebar && (

          <div className="product-ecoscore flex items-center text-sm mb-2">

            <span className="mr-1 text-green-500">
              <FaLeaf></FaLeaf>
            </span>
            <p className="text-green relative">
              <ProductCard  product={product} />
            </p>
          
          </div>
          )}
          
            <div className="product-price flex items-center">
            {product.salePrice != 0 && (
            <p className="sale-price flex text-2xl text-black-500 font-bold mr-2">${product.salePrice}</p>
            )}

            {product.originalPrice !=  0 && (
                <p className="original-price flex gap-4 text-sm line-through text-red-500">${product.originalPrice}</p>
              )}

            </div>
            {/*product.reviewRatio != null && ( 

              <div className="flex items-center text-sm mb-2">
              <span className="mr-1 text-yellow-500">
                <FaPercent />
              </span>
              <p className="text-yellow relative">
                {product.reviewRatio}
                <span className="hover-text-2">Our Relative Review Score - Higher=Better</span>
              </p>
              </div>
            )*/}
              {product.reviewScore != null && (
                <div className="product-review-score flex items-center text-sm mb-2">
                  {calculateStarRating(product.reviewScore)} 
                  ({product.reviewScore}) 
                </div>
              )}
              {product.reviewNumber != null && (
                <div className="product-review-number flex items-center text-sm mb-2">
                <FaUser className="mr-1 text-blue-500" /> {/* Adjust styling as needed */}
                <div className='flex flex-row gap-1'> 
                  <span className="font-bold">{product.reviewNumber}</span> 
                  <span className="">
                    <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">
                      Reviews
                    </a>
                  </span>
                </div>

              </div>
              )}
            

            {product.ingredients && (
              <p className="product-ingredients text-sm">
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
            
            {product.description != null && (

            <p className="product-description text-sm">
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


            <div className="product-shipping-info flex items-left text-sm mb-5">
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
            {<a href={product.url + getAffiliate(product.storeName)} target="_blank" rel="noopener noreferrer" className="text-blue-500 product-url">
              View on {product.storeName}
            </a>}
          </div>
      ))}
      </div>
      
      {/*isFilterVisible && (
        <div className="filter-modal">
          <SideBar onFiltersChange={applyFilters} compiledIngredientsDescriptions={compiledIngredientsDescriptions} />
      </div>)*/}
             
        
         
      </div>
    </div>
  














          
        

  ); 
  }
};


export default ResultsPage;







