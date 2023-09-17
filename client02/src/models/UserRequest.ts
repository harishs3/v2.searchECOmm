import mongoose, { Document, Model, Schema } from 'mongoose';

interface IUserRequest extends Document {
  email: string;
  query: string;
  results: any[];
}

const userRequestSchema: Schema<IUserRequest> = new mongoose.Schema({
  email: String,
  query: String,
  results: [
    {
      product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      overallScore: {
        type: mongoose.Schema.Types.Number, // Use mongoose.Schema.Types.Number for floating-point numbers
      },
    }
  ]}, { timestamps: true });



let UserRequest: mongoose.Model<any>;

try {
  UserRequest = mongoose.model<IUserRequest>('UserRequest');
} catch {
  UserRequest = mongoose.model<IUserRequest>('UserRequest', userRequestSchema);
}

export default UserRequest;
