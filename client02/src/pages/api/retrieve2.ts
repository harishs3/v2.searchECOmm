'use client'
import mongoose from 'mongoose';
import UserRequest from '@/models/UserRequest';
import Product from '@/models/ProductSchema';
import { useUser } from  '@auth0/nextjs-auth0/client';

let errorArray = [
  {
    "_id": "64eea7185acbad7447f83474",
    "storeName": "Public Goods",
    "image": "https:null",
    "title": "Mini Lip Balm",
    "url": "https://www.publicgoods.com/products/copy-of-lip-balm-0-05oz",
    "description": "Our mini lip balm is made with the same organic, high-grade ingredients as our full-sized version, working in harmony with your body to keep your lips moisturized and smooth. It's vegan and gluten-free, and packed with nutrients to nourish your lips. Perfect for both men and women, our mini lip balm is a great option for on-the-go use, whether you're traveling or simply need a smaller size to fit in your pocket or purse. You'll love the healthy, natural feel of our mini lip balm, leaving you with a smile on your face and soft, nourished lips.",
    "salePrice": "10.95",
    "originalPrice": "0",
    "reviewScore": "4.6",
    "shippingInfo": "Free shipping on orders over $45<br>Orders will be processed & shipped the next business day.<br>Shipping is calculated based on business days only; we do not ship on Saturdays, Sundays, and holidays.<br>$50 flat rate over $200.(Canada)<br>When you Recieve the Order<br>Ground: Typically 2-6 business days (Domestic)<br>Ground: 5-10 business days (Canada)",
    "reviewNumber": 524,
    "reviewRatio": 18.19,
    "ECOscore": 1,
    "__v": 0,
    "createdAt": "2023-08-30T02:19:04.193Z",
    "updatedAt": "2023-08-30T02:19:04.193Z",
    "score": 1.5877192982456139
  },
  {
    "_id": "64e94d57e0ed38f88c6c6de0",
    "storeName": "Vanman",
    "image": "https:null",
    "title": "VanMan's Peppermint Beeswax Lip Balm",
    "url": "https://vanman.shop/collections/vanman-collection/products/vanmans-peppermint-beeswax-lip-balm",
    "description": "Everyone knows Burt's Bees pioneered the peppermint beeswax lip balm. What you might not know is Clorox bought the name, and stripped the balm (and all his other products) of their helpful natural ingredients. Now you can find Soybean oil and Canola oil in every tube of Burt’s This is why I created VanMan's Peppermint Beeswax Lip Balm. All stored in a metal container that holds 1.5x standard sticks but with less pocket presence All ingredients organic and highest grade *tin may loosen over time, simply bend the tip a tiny bit to retighten as needed* Beeswax creates a protective layer on the skin, while acting as a natural exfoliator removing dead skin cells Coconut Oil is a natural anti-inflammatory moisturizer Almond Oil acts as a nourishing moisturizer that helps keep lips consistent color Peppermint Oil draws blood to the lips making them appear fuller Rosemary Oil has antiseptic properties and provides a pleasant aroma Lanolin is a wax derived from sheep's wool, that acts as a semi-occlusive moisturizer that moisturizes while also allowing the lips to moisturize themselves Vitamin E Oil is a healing oil that promotes faster regeneration of skin cells Processes in 24-72 Hours, shipping times may vary",
    "salePrice": "12",
    "originalPrice": "0",
    "reviewScore": "4.76",
    "shippingInfo": "Processes in 24-72 Hours, shipping times may vary",
    "reviewNumber": 334,
    "reviewRatio": 12.07,
    "ECOscore": 4,
    "__v": 0,
    "createdAt": "2023-08-26T00:54:47.012Z",
    "updatedAt": "2023-08-26T00:54:47.012Z",
    "score": 1.4940217391304347
  },
  {
    "_id": "64f29c1e9efaa919932fc7b7",
    "storeName": "Dr. Bronners",
    "image": "//www.drbronner.com/cdn/shop/products/US-LipBalm-0.15oz-Peppermint-600_300x.jpg?v=1612416448",
    "title": "Organic Lip Balms",
    "url": "https://www.drbronner.com/collections/lotions-balms/products/peppermint-organic-lip-balms",
    "description": "COOL with Peppermint scent organic lip balm. Dr. Bronner's Organic Lip Balms, made with organic beeswax, provide a protective barrier to the elements with no synthetic ingredients! None! Organic jojoba and avocado oils help with extra moisturization—organic hemp oil is now sourced in the U.S. following hemp legalization! Only the finest essential oils are used for fragrance. Certified organic to USDA National Organic Program standards, because what you put on your lips goes into your body. Not just for lips! Use for dry hands and feet, cuticles, chapped chins and cheeks! Apply to dry patches anywhere on skin, heal cracked fingertips in winter. Dab around the eyes, keep brow hairs in place. Organic Persea Gratissima (Avocado) Oil*, Organic Beeswax, Organic Simmondsia Chinensis (Jojoba) Seed Oil, Organic Cannabis Sativa (Hemp) Seed Oil, Organic Mentha Piperita (Peppermint) Oil, Tocopherol*CERTIFIED FAIR TRADE INGREDIENTS",
    "salePrice": "3.59",
    "originalPrice": "0",
    "reviewScore": "4.8",
    "shippingInfo": "Shipping Policies <br> We offer free shipping via FedEx Ground Economy for all United States orders with a minimum purchase of $45, except for Alaska and Hawaii. <br>Weight-based rates are available for shipments to Alaska, Hawaii, and Puerto Rico. <br>Orders under $45 will be charged for shipping. <br>For free shipping orders, please allow up to 10 business days for FedEx to pick up your shipment and update your tracking. <br>FedEx does not deliver Ground Economy shipments on weekends or holidays.<br>All orders placed on weekdays after 12:00 p.m. PST, weekends, or federal holidays, will begin processing the following business day. <br><br>We do not require a signature for any deliveries. <br>We do not ship to Canada, P.O. Boxes or Freight Forwarders. <br>We offer FedEx SmartPost for military addresses (APO & FPO). <br>For orders outside the United States, please contact one of our International Distributors.",
    "reviewNumber": 92,
    "reviewRatio": 4.23,
    "ECOscore": 2,
    "__v": 0,
    "createdAt": "2023-09-02T02:21:18.543Z",
    "updatedAt": "2023-09-02T02:21:18.543Z",
    "score": 1.4304281345565748
  },
  {
    "_id": "64f29c179efaa919932fc7b1",
    "storeName": "Dr. Bronners",
    "image": "//www.drbronner.com/cdn/shop/products/US-LipBalm-0.15oz-Peppermint-600_300x.jpg?v=1612416448",
    "title": "Organic Lip Balms",
    "url": "https://www.drbronner.com/products/peppermint-organic-lip-balms",
    "description": "COOL with Peppermint scent organic lip balm. Dr. Bronner's Organic Lip Balms, made with organic beeswax, provide a protective barrier to the elements with no synthetic ingredients! None! Organic jojoba and avocado oils help with extra moisturization—organic hemp oil is now sourced in the U.S. following hemp legalization! Only the finest essential oils are used for fragrance. Certified organic to USDA National Organic Program standards, because what you put on your lips goes into your body. Not just for lips! Use for dry hands and feet, cuticles, chapped chins and cheeks! Apply to dry patches anywhere on skin, heal cracked fingertips in winter. Dab around the eyes, keep brow hairs in place. Organic Persea Gratissima (Avocado) Oil*, Organic Beeswax, Organic Simmondsia Chinensis (Jojoba) Seed Oil, Organic Cannabis Sativa (Hemp) Seed Oil, Organic Mentha Piperita (Peppermint) Oil, Tocopherol*CERTIFIED FAIR TRADE INGREDIENTS",
    "salePrice": "3.59",
    "originalPrice": "0",
    "reviewScore": "4.8",
    "shippingInfo": "Shipping Policies <br> We offer free shipping via FedEx Ground Economy for all United States orders with a minimum purchase of $45, except for Alaska and Hawaii. <br>Weight-based rates are available for shipments to Alaska, Hawaii, and Puerto Rico. <br>Orders under $45 will be charged for shipping. <br>For free shipping orders, please allow up to 10 business days for FedEx to pick up your shipment and update your tracking. <br>FedEx does not deliver Ground Economy shipments on weekends or holidays.<br>All orders placed on weekdays after 12:00 p.m. PST, weekends, or federal holidays, will begin processing the following business day. <br><br>We do not require a signature for any deliveries. <br>We do not ship to Canada, P.O. Boxes or Freight Forwarders. <br>We offer FedEx SmartPost for military addresses (APO & FPO). <br>For orders outside the United States, please contact one of our International Distributors.",
    "reviewNumber": 92,
    "reviewRatio": 4.23,
    "ECOscore": 2,
    "__v": 0,
    "createdAt": "2023-09-02T02:21:11.256Z",
    "updatedAt": "2023-09-02T02:21:11.256Z",
    "score": 1.4304281345565748
  },
  {
    "_id": "64f29c1b9efaa919932fc7b5",
    "storeName": "Dr. Bronners",
    "image": "//www.drbronner.com/cdn/shop/products/US-MagicBalm-2oz-Unscented-600_300x.jpg?v=1612418513",
    "title": "Organic Magic Balm",
    "url": "https://www.drbronner.com/products/unscented-organic-magic-balm",
    "description": "Dr. Bronner's Unscented Organic Magic Balm provides instant relief and protection from wind-cold-clothing that has rubbed you raw. Soothe skin safely and simply—no synthetic ingredients, certified to the same National Organic Program that certifies food. Made from a soothing blend of organic beeswax, organic coconut, organic avocado oil, organic jojoba oil and U.S.-grown hemp oil. Use to moisturize-heal chapped-dry skin anywhere on your body! Quickly treat dry hands or cuticles, chapped chins or cheeks ‚Äì provide relief for chafed skin where needed. Heal recently tattooed skin and brighten up old tattoos! For tattoo care, wash your tattoo with one of our soaps, pat the area dry and apply a thin layer of Organic Body Balm over the tattoo. OK! Persea Gratissima (Avocado) Oil,*† Simmondsia Chinensis (Jojoba) Seed Oil,* Cera Alba (Beeswax),* Cocos Nucifera (Coconut) Oil,*† Olea Europaea (Olive) Oil,*† Cannabis Sativa (Hemp) Seed Oil,* Tocopherol *CERTIFIED ORGANIC INGREDIENTS †CERTIFIED FAIR TRADE INGREDIENTS",
    "salePrice": "9.99",
    "originalPrice": "0",
    "reviewScore": "4.9",
    "shippingInfo": "Shipping Policies <br> We offer free shipping via FedEx Ground Economy for all United States orders with a minimum purchase of $45, except for Alaska and Hawaii. <br>Weight-based rates are available for shipments to Alaska, Hawaii, and Puerto Rico. <br>Orders under $45 will be charged for shipping. <br>For free shipping orders, please allow up to 10 business days for FedEx to pick up your shipment and update your tracking. <br>FedEx does not deliver Ground Economy shipments on weekends or holidays.<br>All orders placed on weekdays after 12:00 p.m. PST, weekends, or federal holidays, will begin processing the following business day. <br><br>We do not require a signature for any deliveries. <br>We do not ship to Canada, P.O. Boxes or Freight Forwarders. <br>We offer FedEx SmartPost for military addresses (APO & FPO). <br>For orders outside the United States, please contact one of our International Distributors.",
    "reviewNumber": 108,
    "reviewRatio": 4.7,
    "ECOscore": 5,
    "__v": 0,
    "createdAt": "2023-09-02T02:21:15.669Z",
    "updatedAt": "2023-09-02T02:21:15.669Z",
    "score": 1.428763440860215
  },]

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
        });
        //console.log(retrievedProducts)
        console.log('DATA RETRIEVED')

        return retrievedProducts;
      }
      console.log('no woerko')
      return errorArray
    } catch (error) {
      console.error('Error fetching ranked products:', error);
      return errorArray
    }
  };