'use client'
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import TestProduct from '@/models/TestProduct';
import { useUser } from  '@auth0/nextjs-auth0/client';
import dbConnect from '@/utils/db';

const productModel = process.env.PRODUCT_DB === 'TestProduct' ? TestProduct : Product;

export async function fetchRankedProducts(user: any, query: any) {
    
    await dbConnect();
    
    console.log('in fetch function')
    //const {user} = useUser();
    try {
      if (!user || user==null) {
        const userRequest = await UserRequest.findOne({
          query: query, // Assuming query is passed as a query parameter
        }).sort({ createdAt: -1 });
  
        if (userRequest) {
          const productIds = userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id));
          console.log(productIds)
      
          // Fetch the associated products from the Product collection
          const retrievedProducts = await productModel?.find({
            _id: { $in: productIds },
          });
          console.log('DATA RETRIEVED')
          //console.log(retrievedProducts)
          const sortedProducts = productIds.map((productId: any) =>
            retrievedProducts.find((product: { _id: { equals: (arg0: any) => any; }; }) => product._id.equals(productId))
          );
  
          return sortedProducts;
        }
        //return []
      }
      // Fetch the matching UserRequest document based on user.sub and query
      const userRequest = await UserRequest.findOne({
        email: user.sub,
        query: query, // Assuming query is passed as a query parameter
      }).sort({ createdAt: -1 });

      if (userRequest) {
        const productIds = userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id));
        console.log(productIds)
    
        // Fetch the associated products from the Product collection
        const retrievedProducts = await productModel?.find({
          _id: { $in: productIds },
        });
        console.log('DATA RETRIEVED')
        //console.log(retrievedProducts)
        const sortedProducts = productIds.map((productId: any) =>
          retrievedProducts.find((product: { _id: { equals: (arg0: any) => any; }; }) => product._id.equals(productId))
        );

        return sortedProducts;
      }
      console.log('no woerko')
      return []
    } catch (error) {
      console.error('Error fetching ranked products:', error);
      return [];
    }
  };


