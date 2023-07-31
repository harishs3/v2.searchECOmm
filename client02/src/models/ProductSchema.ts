import mongoose, { Model, Document } from 'mongoose';

const Schema = mongoose.Schema;

const productSchema = new Schema({
  storeName: {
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

// Check if the model has already been defined, and use it if it exists
const Product: Model<Document> = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;
