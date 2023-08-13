'use client'
import { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/utils/db';
import Product from '@/models/ProductSchema';
import fs from 'fs';
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import events from 'events';

const dbURI = 'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@eco-cluster.jiamihu.mongodb.net/test'; //'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@cluster01.nx3olbr.mongodb.net/?retryWrites=true&w=majority';

const eventEmitter = new events.EventEmitter();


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
    const userProducts = await Product.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });
    
    // Save user-specific request and results to userRequests collection
    if (user) {
      const productIds = userProducts.map(product => product._id); // Extract _id values

      const userRequest = await UserRequest.create({
        email: user.email,
        query,
        results: productIds.map(id => id.toString()) // Convert to ObjectId
      });

      // Retrieve the actual product documents based on stored product IDs
      const retrievedProducts = await Product.find({
        _id: { $in: userRequest.results.map(id => new mongoose.Types.ObjectId(id)) } // Retrieve based on stored _id values
      });

      console.log(retrievedProducts);
      
      // Emit an event to trigger the ranking process
      eventEmitter.emit('rank', { email: user.email });
      

    }

    const products = await Product.find();
    //console.log(products)

    // Calculate the accuracy and update the products (You can add this part back if needed)

    // Create a JSON file with the queried/retrieved data
    fs.writeFileSync('src/pages/productData.json', JSON.stringify(userProducts, null, 2));

    return res.status(200).json({ query, products });
  } catch (error) {
    console.error('Error querying products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
