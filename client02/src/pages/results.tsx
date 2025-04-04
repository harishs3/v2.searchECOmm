// Imports and interfaces remain the same

import { NextPage, GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import React, { useEffect, useState } from 'react';
import { useUser } from  '@auth0/nextjs-auth0/client';
import { useRouter } from 'next/dist/client/router';
import { FaComment, FaFlag, FaTimes, FaExclamationTriangle ,  FaList, FaInfoCircle, FaLeaf, FaStar, FaShippingFast, FaUser, FaHeart, FaPercent, FaStarAndCrescent, FaTree, FaInfo, FaFilter } from 'react-icons/fa';
import Link from 'next/link';
import tempProductData from "./productData.json";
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
  link?: string;
}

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
  { name: 'Ancient Healings', link: '?ref=wcjqfepj' }
];

export const getServerSideProps = async (context: any) => {
  const session = await getSession(context.req, context.res);
  let user = session?.user || null;

  const { query } = context.query;
  const rawData = await fetchRankedProducts(user, query);
  const productData = rawData.map((product: any) => {
    const { _id, createdAt, updatedAt, ...rest } = product.toObject();
    return rest;
  });

  const userDB = process.env.PRODUCT_DB === 'TestProduct' ? TestUser : User;
  await dbConnect();
  let rawUserData = await userDB.findOne({ email: user?.email });
  let hasSidebar = rawUserData ? true : false;

  return { props: { productData, hasSidebar } };
};

const ResultsPage: NextPage<ResultsPageProps> = ({ productData, hasSidebar }) => {
  const router = useRouter();
  const searchQuery: any = router.query.query;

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

  const [filteredProducts, setFilteredProducts] = useState(parsedProductsData);
  const compileIngredientsAndDescriptions = (products: any[]) => {
    let compiledString = '';
    products.forEach((product) => {
      if (product.ingredients) compiledString += product.ingredients.toLowerCase() + ' ';
      if (product.description) compiledString += product.description.toLowerCase() + ' ';
    });
    return compiledString;
  };
  const compiledIngredientsDescriptions = compileIngredientsAndDescriptions(filteredProducts);

  interface FiltersType {
    priceFilter: { min: number; max: number; };
    reviewRatioFilter: { min: number; max: number; };
    reviewScoreFilter: { min: number; max: number; };
    reviewNumberFilter: { min: number; max: number; };
  }

  const applyFilters = (filters: FiltersType, selectedIngredients?: Set<string>) => {
    const { priceFilter, reviewRatioFilter, reviewScoreFilter, reviewNumberFilter } = filters;
    const newFilteredProducts = parsedProductsData.filter((product) => {
      let ingredientsMatch = true;
      if (selectedIngredients) {
        const productIngredients = (product.ingredients || '') + (product.description || '');
        ingredientsMatch = Array.from(selectedIngredients).every(ingredient =>
          productIngredients.toLowerCase().includes(ingredient.toLowerCase())
        );
      }
      return ingredientsMatch &&
        product.salePrice >= priceFilter.min && product.salePrice <= priceFilter.max &&
        product.reviewRatio >= reviewRatioFilter.min && product.reviewRatio <= reviewRatioFilter.max &&
        product.reviewScore >= reviewScoreFilter.min && product.reviewScore <= reviewScoreFilter.max &&
        product.reviewNumber >= reviewNumberFilter.min && product.reviewNumber <= reviewNumberFilter.max;
    });
    setFilteredProducts(newFilteredProducts);
  };

  useEffect(() => {
    applyFilters({
      priceFilter: { min: 0, max: Infinity },
      reviewRatioFilter: { min: 0, max: Infinity },
      reviewScoreFilter: { min: 0, max: Infinity },
      reviewNumberFilter: { min: 0, max: Infinity }
    }, new Set<string>());
  }, []);

  const [showIngredientPopup, setShowIngredientPopup] = useState(false);
  const [selectedPopupProduct, setSelectedPopupProduct] = useState<ResultsProduct | null>(null);
  const [showDesc, setShowDesc] = useState(false);
  const [showIngr, setShowIngr] = useState(true);

  const openIngredientsPopup = (product: ResultsProduct) => {
    setSelectedPopupProduct(product);
    setShowIngredientPopup(true);
    setShowDesc(false);
    setShowIngr(true);
  };
  const closeIngredientsPopup = () => {
    setShowIngredientPopup(false);
    setSelectedPopupProduct(null);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-28 mt-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-emerald-700">Search results for "{searchQuery}"</h1>
        <p className="text-gray-600 text-base mt-2">{filteredProducts.length} nontoxic products found</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-10">
        <div className="w-full lg:w-1/4 bg-gradient-to-br from-green-50 to-white p-4 rounded-xl shadow-md border border-emerald-200">
          <SideBar
            compiledIngredientsDescriptions={compiledIngredientsDescriptions}
            onFiltersChange={applyFilters}
            hasSidebar={true}
          />
        </div>

        <div className="w-full lg:w-3/4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <div key={index} className="relative border bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-all">
                <button
                  onClick={() => openIngredientsPopup(product)}
                  title="Click to view ingredients and description"
                  className="absolute top-3 left-3 z-20 bg-white text-emerald-600 p-2 rounded-full shadow-md hover:shadow-lg transition duration-300"
                >
                  <FaList className="text-xl hover:text-emerald-800" />
                </button>
                <img src={product.image} alt={product.title} className="w-full h-48 object-contain mb-4" />
                <div className="flex flex-col space-y-2">
                  <h3 className="text-sm font-bold text-gray-900 line-clamp-2">{product.title}</h3>
                  <span className="text-xs uppercase text-gray-400">{product.storeName}</span>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs">
                    <FaLeaf /> <span>{product.ECOscore}</span>
                  </div>
                  <div className="text-emerald-700 font-semibold text-lg">${product.salePrice}</div>
                  <div className="flex items-center text-xs text-gray-600 gap-1">
                    <FaStar className="text-yellow-400" /> {product.reviewScore || 'N/A'}
                    <FaUser className="ml-3 text-blue-500" /> {product.reviewNumber || 'N/A'} reviews
                  </div>
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 text-sm font-medium mt-2"
                  >
                    View Product On {product.storeName}→
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showIngredientPopup && selectedPopupProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start z-50 py-24 overflow-y-auto">
          <div className="relative bg-white rounded-xl w-[90%] max-w-2xl max-h-[80vh] p-6 overflow-y-auto">
            <button
              onClick={closeIngredientsPopup}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-500 text-lg"
            >
              <FaTimes />
            </button>
            <h2 className="text-2xl font-bold mb-4 text-emerald-700 text-center">Ingredients & Description</h2>
            <div>
              <button
                onClick={() => setShowIngr(!showIngr)}
                className="text-md font-semibold text-left w-full text-emerald-600 mb-2"
              >
                {showIngr ? '▼ Ingredients' : '► Ingredients'}
              </button>
              {showIngr && (
                <p className="text-sm text-gray-700 mb-4 whitespace-pre-wrap">
                  {selectedPopupProduct.ingredients || 'N/A'}
                </p>
              )}

              <button
                onClick={() => setShowDesc(!showDesc)}
                className="text-md font-semibold text-left w-full text-emerald-600 mb-2"
              >
                {showDesc ? '▼ Description' : '► Description'}
              </button>
              {showDesc && (
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {selectedPopupProduct.description || 'N/A'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
