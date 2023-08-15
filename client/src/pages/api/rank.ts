import events from 'events';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import dbConnect from '@/utils/db';
import mongoose from 'mongoose'

const eventEmitter = new events.EventEmitter();

eventEmitter.on('rankData', async ({ email, userRequest, user }) => {
  // Get the current user using useUser
  console.log('rank event received')
  await dbConnect();

  if (user && user.email === email) {
    // Find the most recent user request based on timestamp
    const mostRecentRequest = await UserRequest.findOne(
      { email },
      {},
      { sort: { createdAt: -1 } }
    );
    if (mostRecentRequest) {
      // Retrieve the actual product documents based on stored product IDs
      const retrievedProducts = await Product.find({
        _id: { $in: userRequest.results.map((id: string | number | mongoose.mongo.BSON.ObjectId | mongoose.mongo.BSON.ObjectIdLike | Uint8Array | undefined) => new mongoose.Types.ObjectId(id)) } // Retrieve based on stored _id values
      });
      console.log(retrievedProducts)

      // Perform ranking algorithm and obtain new order of ObjectIds
      const newOrder = retrievedProducts.map(product => product._id);

      // Update the UserRequest document with the new order
      await UserRequest.updateOne(
        { _id: mostRecentRequest._id },
        { $set: { productIds: newOrder } }
      );

      console.log('Data has been ranked and updated.');
    }
  }
});