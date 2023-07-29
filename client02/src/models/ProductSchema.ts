import mongoose from 'mongoose'

const Schema = mongoose.Schema;

const productSchema = new Schema({
  site: {
    type: String,
    required: true,
  },
  title: String,
  url: String,
  description: String,
  salePrice: String,
  originalPrice: String,
  reviewScore: String,
  shippingInfo: String,
}, { timestamps: true });

productSchema.index({
  productTitle: 'text',
  productDescription: 'text'
});

const Product = mongoose.model('Product', productSchema);

export default Product