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
  reviewNumber: Number,
  ECOscore: Number,
  
}, { timestamps: true });

productSchema.index({
  title: 'text',
  description: 'text',
  
});


let Product: mongoose.Model<any>;

try {
  Product = mongoose.model('Product');
} catch {
  Product = mongoose.model('Product', productSchema);
}

export default Product;



/*
const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;

 */