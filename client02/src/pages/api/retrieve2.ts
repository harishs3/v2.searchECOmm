'use client'
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import { useUser } from  '@auth0/nextjs-auth0/client';


export async function fetchRankedProducts() {
    console.log('in fetch function')
    //const {user} = useUser();
    try {
      //if (!user) {
        //return []
      //}
      // Fetch the matching UserRequest document based on user.sub and query
      const userRequest = await UserRequest.findOne({
        //email: user.sub,
        //query: userQuery, // Assuming query is passed as a query parameter
      }).sort({ createdAt: -1 });

      if (userRequest) {
        const productIds = userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id));

        // Fetch the associated products from the Product collection
        const retrievedProducts = await Product.find({
          _id: { $in: productIds },
        }).limit(10); // Add .limit(10) to limit the results to the first 10 matching documents.
        //console.log(retrievedProducts)
        console.log('DATA RETRIEVED')

        return retrievedProducts;
      }
      console.log('no woerko')
      return []
    } catch (error) {
      console.error('Error fetching ranked products:', error);
      return [];
    }
  };