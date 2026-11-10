import Product from '@/models/ProductSchema';
import UserRequest from '@/models/UserRequest';
import dbConnect from '@/utils/db';
import { getSession } from '@auth0/nextjs-auth0';
import mongoose from 'mongoose';
import type { NextApiRequest, NextApiResponse } from 'next';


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
  
const rankProducts = async (user: any, weights: number[]) => {
    await dbConnect();
    console.log('Reranking Started');
    //console.log(weights)
    //console.log(user)
    const mostRecentRequest = await UserRequest.findOne(
      { email: user.sub },
      {},
      { sort: { createdAt: -1 } }
    );
  
    console.log(mostRecentRequest)
    if (mostRecentRequest) {
      const retrievedProducts = await Product.find({
        _id: { $in: mostRecentRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id)) },
      });
  
      retrievedProducts.forEach((product) => {
        const searchQueryWords = mostRecentRequest.query.split(' ');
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
        product.ecoScore = product.ECOscore;
        product.priceScore = calculateRelativePriceScore(product.salePrice);
        product.priceDropScore = calculatePriceDropScore(product.originalPrice, product.salePrice);
  
        // Calculate Overall Score with dynamic weights
        const sortedMetrics = [
          { key: 'accuracy', weight: weights[0] },
          { key: 'priceScore', weight: weights[1] },
          { key: 'reviewRatio', weight: weights[2] },
          { key: 'ecoScore', weight: weights[3] },
          { key: 'shippingScore', weight: weights[4] },
          { key: 'priceDropScore', weight: weights[5] },
        ];
  
        product.overallScore = sortedMetrics.reduce(
          (score, metric) => score + product[metric.key] * metric.weight,
          0
        );
      });
  
      retrievedProducts.sort((a, b) => b.overallScore - a.overallScore);
  
      mostRecentRequest.rankedProductIds = retrievedProducts.map((product) => product._id);
      //console.log(mostRecentRequest)
      await mostRecentRequest.save(mostRecentRequest.rankedProductIds);
  
      return retrievedProducts;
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
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return res.status(405).json({error:'Method not allowed'}); }
  if (req.method === 'POST') {
    try {
      await dbConnect();

      const session = await getSession(req, res);
      if (!session?.user?.sub) return res.status(401).json({error:'Authentication required'});
      const user = session.user;
      const { newWeights } = req.body || {};
      if (!Array.isArray(newWeights) || newWeights.length !== 6 || newWeights.some((weight: unknown) => typeof weight !== 'number' || !Number.isFinite(weight) || weight < 0 || weight > 100) || newWeights.every((weight: number) => weight === 0)) return res.status(400).json({error:'Provide six finite, nonnegative weights with a positive total'});

      // Rerank products using updated weights
      const rerankedProducts = await rankProducts(user, newWeights);
      res.status(200).json({ rerankedProducts });
    } catch (error) {
      console.error('Error reranking products:', error);
      res.status(500).json({ error: 'Failed to rerank products' });
    }
  }
}
