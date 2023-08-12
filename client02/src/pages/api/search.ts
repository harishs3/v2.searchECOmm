'use client'
import { NextApiRequest, NextApiResponse } from 'next';
//import dbConnect from '@/utils/db';
import Product from '@/models/ProductSchema';
import fs from 'fs';
import mongoose from 'mongoose';
import mongodb from 'mongodb'
import UserRequest from '@/models/UserRequest';

const dbURI = 'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@eco-cluster.jiamihu.mongodb.net/test'; //'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@cluster01.nx3olbr.mongodb.net/?retryWrites=true&w=majority';


const connection: { isConnected?: number } = {};
async function dbConnect() {
  if (connection.isConnected) {
    return;
  }

  try {
    await mongoose.connect(dbURI);
    connection.isConnected = mongoose.connections[0].readyState;
    console.log('Connected to DB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { query } = req.body;
  const { user } = req.body
  try {



    // Establish a connection to the MongoDB database
    await dbConnect();


    const userProducts = await Product.find({
      $or: [
        { title: { $regex: query, $options: 'i' } }, // Case-insensitive title search
        { description: { $regex: query, $options: 'i' } } // Case-insensitive description search
      ]
    });

    // Save user-specific request and results to userRequests collection
    if (user) {
      await UserRequest.create({
        email: user.email, // Use user's email as identifier
        query,
        results: userProducts
      });
    }
    const products = await Product.find();
    //console.log(products)

    // Calculate the accuracy and update the products (You can add this part back if needed)

    // Create a JSON file with the queried/retrieved data
    fs.writeFileSync('src/pages/productData.json', JSON.stringify(products, null, 2));

    return res.status(200).json({ query, products });
  } catch (error) {
    console.error('Error querying products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

const product0s = [

  {
    "storeName": "Amazon",
    "productImage": "https://m.media-amazon.com/images/I/81k-E1f5-LL._AC_UL400_.jpg",
    "title": "LANE LINEN 100% Organic Cotton Pure White Full Sheets Set 4-Piece Long Staple Percale Weave Bedding for Bed Breathable Fits Mattress Upto 15\" Deep",
    "url": "https://www.amazon.com/sspa/click?ie=UTF8&spc=MTozNTY5NTg4NTQyNTQxNjExOjE2OTA3NDI1MDY6c3BfYXRmOjIwMDA0NjM2NDY4Nzc3MTo6MDo6&url=%2FOrganic-Full-Sheets-Breathable-Certified-Mattress%2Fdp%2FB07RZ3NVWZ%2Fref%3Dsr_1_1_sspa%3Fkeywords%3Dorganic%2Bbedding%26qid%3D1690742506%26sr%3D8-1-spons%26sp_csd%3Dd2lkZ2V0TmFtZT1zcF9hdGY%26psc%3D1",
    "description": "Join Prime to buy this item at $34.99FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "salePrice": "39.99",
    "originalPrice": "49.99",
    "reviewScore": "4.4",
    "shippingInfo": "FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "reviewNumber": "8,748",
    "organicScore": 2
  },
  {
    "storeName": "Amazon",
    "productImage": "https://m.media-amazon.com/images/I/71CKmQ3+FmL._AC_UL400_.jpg",
    "title": "THREAD SPREAD 100% Organic Cotton Bed Sheet Set - Crisp and Cooling Percale Weave, Soft Breathable, Eco-Friendly, 4 Piece Bedding Set, Deep Pocket with All-Around Elastic, (Queen, Pistachio Green)",
    "url": "https://www.amazon.com/sspa/click?ie=UTF8&spc=MTozNTY5NTg4NTQyNTQxNjExOjE2OTA3NDI1MDY6c3BfYXRmOjIwMDE3MTcwOTkwMDk5ODo6MDo6&url=%2F100-Organic-Cotton-Bed-Sheet%2Fdp%2FB0B1MHDXSJ%2Fref%3Dsr_1_2_sspa%3Fkeywords%3Dorganic%2Bbedding%26qid%3D1690742506%26sr%3D8-2-spons%26sp_csd%3Dd2lkZ2V0TmFtZT1zcF9hdGY%26psc%3D1",
    "description": "Join Prime to buy this item at $30.87FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "salePrice": "62.99",
    "originalPrice": "N/A",
    "reviewScore": "4.3",
    "shippingInfo": "FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "reviewNumber": "291",
    "organicScore": 1
  },
  {
    "storeName": "Amazon",
    "productImage": "https://m.media-amazon.com/images/I/71PDH+picTL._AC_UL400_.jpg",
    "title": "Purity Home Organic 100% Cotton Percale Sheet Set, Twin Ivory, College Dorm Twin 3 Piece Cooling Bed Sheets, with Elasticized Deep Pockets, Eco-Friendly & Breathable, Bedding Sheets for Twin Size Bed",
    "url": "https://www.amazon.com/sspa/click?ie=UTF8&spc=MTozNTY5NTg4NTQyNTQxNjExOjE2OTA3NDI1MDY6c3BfYXRmOjIwMDA3MDMwOTM1MDM5ODo6MDo6&url=%2FPurity-Home-Organic-Ultra-Light-Breathable%2Fdp%2FB087TFSJY7%2Fref%3Dsr_1_3_sspa%3Fkeywords%3Dorganic%2Bbedding%26qid%3D1690742506%26sr%3D8-3-spons%26sp_csd%3Dd2lkZ2V0TmFtZT1zcF9hdGY%26psc%3D1",
    "description": "FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "salePrice": "29.99",
    "originalPrice": "44.99",
    "reviewScore": "4.2",
    "shippingInfo": "FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "reviewNumber": "2,700",
    "organicScore": 1
  },
  {
    "storeName": "Amazon",
    "productImage": "https://m.media-amazon.com/images/I/81P5CvXpRNL._AC_UL400_.jpg",
    "title": "Bare Home 100% Organic Cotton Queen Sheet Set - Crisp Percale Weave - Lightweight & Breathable - Bedding Sheets & Pillowcases (Queen, Bering Sea)",
    "url": "https://www.amazon.com/sspa/click?ie=UTF8&spc=MTozNTY5NTg4NTQyNTQxNjExOjE2OTA3NDI1MDY6c3BfYXRmOjIwMDA5MTU0MjEwNDEzMTo6MDo6&url=%2FBare-Home-Organic-Cotton-Sheet%2Fdp%2FB08FCTF5MB%2Fref%3Dsr_1_4_sspa%3Fkeywords%3Dorganic%2Bbedding%26qid%3D1690742506%26sr%3D8-4-spons%26sp_csd%3Dd2lkZ2V0TmFtZT1zcF9hdGY%26psc%3D1",
    "description": "Lowest price in 30 daysFREE delivery Aug 7 - 14 Or fastest delivery Aug 1 - 3",
    "salePrice": "53.99",
    "originalPrice": "62.99",
    "reviewScore": "4.1",
    "shippingInfo": "FREE delivery Aug 7 - 14 Or fastest delivery Aug 1 - 3",
    "reviewNumber": "289",
    "organicScore": 1
  },
  {
    "storeName": "Amazon",
    "productImage": "https://m.media-amazon.com/images/I/51wTmEZ5sGL._AC_UL400_.jpg",
    "title": "Goose Feathers Down Comforter King - 100% Organic Cotton Quilted Medium Warm All Seasons Duvet Insert or Stand-Alone Comforter (106x90, Ivory White)",
    "url": "https://www.amazon.com/Oaken-Cat-Goose-Feather-Down-Comforter/dp/B082WVS7VH/ref=sr_1_5?keywords=organic+bedding&qid=1690742506&sr=8-5",
    "description": "White/All-seasonFREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1 More Buying Choices$77.47(4 used & new offers)",
    "salePrice": "89.90",
    "originalPrice": "N/A",
    "reviewScore": "4.5",
    "shippingInfo": "FREE delivery Fri, Aug 4 Or fastest delivery Tue, Aug 1",
    "reviewNumber": "1,342",
    "organicScore": 1
  },
]