import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const productSchema = new Schema({
  storeName: {
    type: String,
    required: true,
  },
  image: String,
  title: String,
  url: String,
  description: String,
  salePrice: String,
  originalPrice: String,
  reviewScore: String,
  shippingInfo: String,
  ingredients: String,
  reviewNumber: Number,
  ECOscore: Number,
  
}, { timestamps: true });

productSchema.index({
  title: 'text',
  description: 'text',
  
});


let TestProduct: mongoose.Model<any>;

try {
    TestProduct = mongoose.model('TestProduct');
} catch {
    TestProduct = mongoose.model('TestProduct', productSchema);
}

export default TestProduct;



