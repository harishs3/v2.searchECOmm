import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import { NextApiRequest, NextApiResponse } from 'next';



export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('in fetch function')

  try {
    const { query } = req.body;
    //const { user } = req.body
    //if (!user) {
      //return []
    //}
    // Fetch the matching UserRequest document based on user.sub and query
    const userRequest = await UserRequest.findOne({
      //email: user.sub,
      query: query, // Assuming query is passed as a query parameter
    }).sort({ createdAt: -1 });

    if (userRequest) {
      const productIds = userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id));
      console.log(productIds)

      // Fetch the associated products from the Product collection
      const retrievedProducts = await Product.find({
        _id: { $in: productIds },
      });
      console.log('DATA RETRIEVED')
      //console.log(retrievedProducts)
      const sortedProducts = productIds.map((productId: any) =>
        retrievedProducts.find((product) => product._id.equals(productId))
      );
      //console.log(sortedProducts[0]._id)

      return res.status(200).json(sortedProducts); // Send the array directly
      //return retrievedProducts;
    }
    console.log('no woerko')

    return []
  } catch (error) {
    console.log('Error fetching ranked products:', error);
    return res.status(200).json([]); // Send an empty array if no userRequest is found
  }
}
/*
export const fetchRankedProducts = async () => {
    console.log('in fetch function')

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
        });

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

*/