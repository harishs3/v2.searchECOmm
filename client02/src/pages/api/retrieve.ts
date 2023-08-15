import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import dbConnect from '@/utils/db';


export const fetchRankedProducts = async (user: any, userQuery: any) => {
    
    await dbConnect()
    console.log('connected to db')

    try {
      if (!user) {
        return []
      }
      // Fetch the matching UserRequest document based on user.sub and query
      const userRequest = await UserRequest.findOne({
        email: user.sub,
        query: userQuery, // Assuming query is passed as a query parameter
      }).sort({ createdAt: -1 });

      if (userRequest) {
        const productIds = userRequest.results.map(id => new mongoose.Types.ObjectId(id));

        // Fetch the associated products from the Product collection
        const retrievedProducts = await Product.find({
          _id: { $in: productIds },
        });

        return retrievedProducts;
      }

      return [];
    } catch (error) {
      console.error('Error fetching ranked products:', error);
      return [];
    }
  };