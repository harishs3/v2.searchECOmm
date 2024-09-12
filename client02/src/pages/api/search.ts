'use client'
import { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/utils/db';
import Product from '@/models/ProductSchema';
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import TestProduct from '@/models/TestProduct';

const productModel = process.env.PRODUCT_DB === 'TestProduct' ? TestProduct : Product;


const calculateShippingScore = (shippingInfo: string): number => {
  let shippingScore = 0;

  if (/\bfree\b/i.test(shippingInfo)) {
    shippingScore += 0.5;
  }

  if (/\d+\s*(day|days)/i.test(shippingInfo)) {
    shippingScore += 0.3;
  }

  if (/\$\d+/i.test(shippingInfo)) {
    shippingScore += 0.2;
  }

  return shippingScore;
};

const calculatePriceDropScore = (originalPrice: number, salePrice: number): number => {
  if (originalPrice === 0) {
    return 0;
  }

  const priceDropPercentage = ((originalPrice - salePrice) / originalPrice) * 100;
  return Math.max(0, priceDropPercentage); // Ensure the score is not negative
};

const rankProducts = async (user: any, userRequest: any, userQuery: string, userProductScores: any) => {
  await dbConnect();
  //console.log('Ranking Started')
  //console.log(userQuery)
  //if (user && user.sub === user.email) {
    const mostRecentRequest = await UserRequest.findOne(
      {_id: user._id, query: userQuery },
      {},
      { sort: { createdAt: -1 } }
    );

    //console.log('Unranked: ', userRequest)
      console.log(userProductScores)
    //if (mostRecentRequest && mostRecentRequest._id.equals(userRequest._id)) {
      const retrievedProducts = await Product.find({
        _id: { $in: userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id)) },
      });
      //console.log(retrievedProducts)
      for (const product of retrievedProducts) {
        // Find the corresponding userProductScore for the product
        const userProductScore = userProductScores.find((userProduct: any) => userProduct._id.equals(product._id));
      
        if (userProductScore) {
          // Use the score from userProductScore to set the accuracy
          product.accuracy = userProductScore.score;
          console.log(product.accuracy);
        } else {
          console.log('Score not found for product:', product._id);
        }
      
          
          // Calculate Shipping Score
          product.shippingScore = calculateShippingScore(product.shippingInfo);
          product.shippingScore = parseFloat(product.shippingScore)

          //console.log('shipping',product.shippingScore)
          //console.log(typeof product.shippingScore)

          // Calculate Price Drop Score
          product.priceDropScore = calculatePriceDropScore(product.originalPrice, product.salePrice);
          product.priceDropScore = parseFloat(product.priceDropScore)

          //console.log('Drop',product.priceDropScore)
          //console.log(typeof product.priceDropScore)

          product.reviewRatioScore = parseFloat(product.reviewRatio)
          //console.log('ratio', product.reviewRatio)

          //console.log(typeof product.reviewRatio)

          //console.log('ratio', product.reviewRatioScore)
          product.priceScore = parseFloat(product.salePrice)
          product.originalPrice = parseFloat(product.originalPrice)

          //console.log('price', product.priceScore)
          //console.log(typeof product.priceScore)

          product.ecoScore = parseFloat(product.ECOscore);
          //console.log('eco', product.ecoScore)
          //console.log("type ",typeof product.ecoScore)

          // Calculate Overall Score with weights
          //product.overallScore = product.accuracy// + product.priceScore + product.ecoScore + product.shippingScore + product.priceDropScore; //+ product.reviewRatioScore 
          
          product.overallScore = 
            (product.accuracy) +
            //(product.priceScore) +
            //(product.reviewRatio) +
            //(product.ecoScore) +
            //(product.shippingScore) +
            //(product.priceDropScore);
            0
        //console.log(product.overallScore, " \n")
      
        }
      
      console.log('OverallScores Before Sorting:');
      retrievedProducts.forEach((product) => {
        console.log(product._id, product.overallScore);
      });
      
      // Sort the retrievedProducts array
      retrievedProducts.sort((a, b) => b.overallScore - a.overallScore);
      
      // Log the overallScore values after sorting
      console.log('OverallScores After Sorting:');
      retrievedProducts.forEach((product) => {
        console.log(product._id, product.overallScore);
      });     
      // Update userRequest with ranked productIds and their overallScores
      userRequest.results = retrievedProducts.map((product) => product._id);
      //userRequest.results = retrievedProducts.map((product) => ({
        //product_id: product._id,
        //overallScore: product.overallScore,
      //}));
      // Save updated userRequest
      await userRequest.save();

      return retrievedProducts;
    //}
  //}
}


function levenshteinDistance(str1: string | any[], str2: string | any[]) {
  const m = str1.length;
  const n = str2.length;
  const dp = [...Array(m + 1)].map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      if (i === 0) {
        dp[i][j] = j;
      } else if (j === 0) {
        dp[i][j] = i;
      } else if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i][j - 1], dp[i - 1][j], dp[i - 1][j - 1]);
      }
    }
  }

  return dp[m][n];
}


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { query } = req.body;
  const { user } = req.body

  try {

    // Establish a connection to the MongoDB database
    await dbConnect();

    // Perform fuzzy search using text index
    const userProducts = await productModel.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });
    
    // Iterate through the userProducts and set the score field
    for (const product of userProducts) {
      product.score = product.score || 0; // Default to 0 if score is undefined
    }

    
    const userProductScores = userProducts.map((userProduct) => ({
      _id: userProduct._id,
      score: userProduct.score,
    }));
    
    //console.log(userProductScores)


    // Save user-specific request and results to userRequests collection
    if (user) {
      const productIds = userProducts.map(product => product._id); // Extract _id values

      const userRequest = await UserRequest.create({
        email: user.sub,
        query,
        results: productIds.map(id => id.toString()), // Convert to ObjectId
      });

      // Trigger ranking process
      //const rankedProducts = await rankProducts(user, userRequest, query, userProductScores)
      // Update the userRequest document with the new ranked productIds order
      //if (rankedProducts.length > 0) {
        //userRequest.results = rankedProducts.map((product) => product._id);
      await userRequest.save();
      //} 
    } else{
      const productIds = userProducts.map(product => product._id); // Extract _id values

      const userRequest = await UserRequest.create({
        user: null,
        query,
        results: productIds.map(id => id.toString()), // Convert to ObjectId
      });
      await userRequest.save();

    }

    return res.status(200).json({ userProducts });
  } catch (error) {
    console.log('Error querying products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}


/*
        product.overallScore = 0; // Initialize overallScore
        const searchQueryWords = userQuery.split(' ');
        const titleWords = product.title.split(' ') //+ product.title.split("-");
        const descriptionWords = product.description.split(' ');
        let matchedWords = 0;
        
        if (titleWords.length > 0) {
          titleWords.forEach((titleWord: any) => {
            searchQueryWords.forEach((queryWord) => {
              if (titleWord.includes(queryWord)) {
                // Give more weight to matches in the title
                matchedWords += 1;
              } else {
                const distance = levenshteinDistance(queryWord, titleWord);
                if (distance <= 5) {
                  matchedWords+= 0.01;
                }
              }
            });
          });
        }
        
        // Lower weight for matches in the description
        if (descriptionWords.length > 0) {
          descriptionWords.forEach((descWord: any) => {
            searchQueryWords.forEach((queryWord) => {
              if (descWord.includes(queryWord)) {
                matchedWords++;
              } else {
                const distance = levenshteinDistance(queryWord, descWord);
                if (distance <= 5) {
                  matchedWords++;
                }
              }
            });
          });
        }
        
        product.accuracy = (matchedWords / (titleWords.length + descriptionWords.length)) * 100;      
        product.accuracy = parseFloat(product.accuracy)
        */
        /*
        // Calculate Accuracy Score
        const searchQueryWords = userQuery.split(' ');
        const productWords = (product.title + ' ' + product.description).split(' ');
        let matchedWords = 0;
        if (productWords.length > 0) {
          productWords.forEach((productWord) => {
            searchQueryWords.forEach((queryWord: string) => {
              if (productWord.includes(queryWord)) {
                matchedWords++;
              } else {
                const distance = levenshteinDistance(queryWord, productWord);
                if (distance <= 5) {
                  matchedWords++;
                }
              }
            });
          });
        }
        product.accuracy = (matchedWords / productWords.length) * 100;
        */
       
        //console.log('Drop',product.accuracy)


        /*
        const searchQueryWords = userQuery.split(' ');
        let matchedWords = 0;

        // Weight for storeName
        if (product.storeName) {
          product.overallAccuracy += calculateWeightedScore(product.storeName, searchQueryWords, 10, matchedWords);
        }
      
        // Weight for title
        if (product.title) {
          product.overallAccuracy += calculateWeightedScore(product.title, searchQueryWords, 8, matchedWords);
        }
      
        // Weight for description
        if (product.description) {
          product.overallAccuracy += calculateWeightedScore(product.description, searchQueryWords, 1, matchedWords);
        }
        
        // Calculate accuracy as a percentage
        const totalWeight = 10 + 8 + 1; // Sum of weights
        product.accuracy = (product.overallAccuracy / totalWeight) * 100;
        product.accuracy = parseFloat(product.accuracy.toFixed(2)); // Round to 2 decimal places
        console.log("accuracy", product.accuracy)

      // Function to calculate the weighted score
      function calculateWeightedScore(text: any, queryWords: any, weight: any, matchedWords: number) {
        const words = text.split(' ');
      
        words.forEach((word: any) => {
          queryWords.forEach((queryWord: any) => {
            if (word.toLowerCase().includes(queryWord.toLowerCase())) {
              // Give more weight to matches in the title
              matchedWords += 1;
              //matchedWords *= weight;
            }
          });
        });
      }
      */
