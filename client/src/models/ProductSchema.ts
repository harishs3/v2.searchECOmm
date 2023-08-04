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
  description: 'text'
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;
