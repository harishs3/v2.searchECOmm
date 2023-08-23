import events from 'events';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import dbConnect from '@/utils/db';
import mongoose from 'mongoose'
import { NextApiRequest, NextApiResponse } from 'next/types';


const calculateRelativePriceScore = (price: number) => {
  // Higher scores for lower prices
  const relativePriceScore = 1 / price;

  return relativePriceScore;
};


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

const rankProducts = async (user: any, userRequest: any) => {
  await dbConnect();
  console.log('Ranking Started')
  if (user && user.sub === userRequest.email) {
    const mostRecentRequest = await UserRequest.findOne(
      { email: user.email },
      {},
      { sort: { createdAt: -1 } }
    );

    if (mostRecentRequest && mostRecentRequest._id.equals(userRequest._id)) {
      const retrievedProducts = await Product.find({
        _id: { $in: userRequest.productIds.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id)) },
      });
      //console.log(retrievedProducts)
      retrievedProducts.forEach((product) => {
        console.log(product)
        // Calculate Accuracy Score
        const searchQueryWords = userRequest.query.split(' ');
        const productWords = (product.title + ' ' + product.description).split(' ');
        let matchedWords = 0;
        productWords.forEach((productWord) => {
          searchQueryWords.forEach((queryWord: string) => {
            if (productWord.includes(queryWord)) {
              matchedWords++;
            } else {
              const distance = levenshteinDistance(queryWord, productWord);
              if (distance <= 2) {
                matchedWords++;
              }
            }
          });
        });
        product.accuracy = (matchedWords / productWords.length) * 100;
        
        product.shippingScore = calculateShippingScore(product.shippingInfo);
        product.shippingScore = calculateShippingScore(product.shippingInfo)
        product.ecoScore = product.ECOscore
        product.priceScore = calculateRelativePriceScore(product.salePrice)
        product.priceDropScore = calculatePriceDropScore(product.originalPrice, product.salePrice);
        // Calculate Overall Score with weights
        //console.log('ratio', product.reviewRatio)

        let accuracyWeight = 1
        let priceWeight = 0.3
        let reviewWeight = 0.2
        let ecoWeight = 0.1
        let shippingWeight = 0.1
        let dropWeight = 0.1

        product.overallScore = 
          (product.accuracy * accuracyWeight) +
          (product.priceScore * priceWeight) +
          (product.reviewRatio * reviewWeight) +
          (product.ecoScore * ecoWeight) +
          (product.shippingScore * shippingWeight) +
          (product.priceDropScore * dropWeight);
        console.log(product.overallScore)
      });

      // Sort products by overallScore in descending order
      retrievedProducts.sort((a, b) => b.overallScore - a.overallScore);

      // Update userRequest with ranked productIds
      userRequest.rankedProductIds = retrievedProducts.map((product) => product._id);

      // Save updated userRequest
      await userRequest.save();

      return retrievedProducts;
    }
  }

  return [];
};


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

  console.log('Request recieved: Ranking Beginning')
  const { userRequest, user } = req.body;

  try {
    const rankedProducts = await rankProducts(user, userRequest);

    // Update the userRequest document with the new ranked productIds order
    if (rankedProducts.length > 0) {
      userRequest.productIds = rankedProducts.map((product) => product._id);
      await userRequest.save();
    }
    console.log('Ranked Data: ', rankProducts)

    //return res.status(200).json({ rankedProducts });
  } catch (error) {
    console.error('Error ranking products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}