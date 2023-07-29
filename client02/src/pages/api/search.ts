import { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/utils/db';
import Product from '@/models/ProductSchema';
import fs from 'fs'
import path from 'path'


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { query } = req.body;

  try {
    // Establish a connection to the MongoDB database
    await dbConnect();

    // Query the database for products matching the search query
    const products = await Product.find(
      {
        $text: {
          $search: query,
          $caseSensitive: false,
          $diacriticSensitive: false,
        },
      },
      {
        score: { $meta: 'textScore' },
      }
    )
      .sort({ score: { $meta: 'textScore' } })
      .lean();

    // Calculate the accuracy and update the products (You can add this part back if needed)

    // Create a JSON file with the queried/retrieved data
    fs.writeFileSync('productData.json', JSON.stringify(products, null, 2));

    return res.status(200).json({ message: 'Query successful', products });
  } catch (error) {
    console.error('Error querying products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
