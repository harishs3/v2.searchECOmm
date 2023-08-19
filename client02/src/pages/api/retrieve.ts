import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';


export const fetchRankedProducts = async () => {
    console.log('in fetch function')
    //const { user } = useUser();
    //console.log(user)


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
        //console.log(retrievedProducts)
        console.log('DATA RETRIEVED')
        //console.log(retrievedProducts)
        //console.log(retrievedProducts)
        return retrievedProducts;
      }

    } catch (error) {
      console.error('Error fetching ranked products:', error);
      return [];
    }
  };