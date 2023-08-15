import mongoose, { Document, Model, Schema } from 'mongoose';

interface IUserRequest extends Document {
  email: string;
  query: string;
  results: any[]; // Adjust the type based on your data structure
}

const userRequestSchema: Schema<IUserRequest> = new mongoose.Schema({
  email: String,
  query: String,
  results: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }] // Reference to Product documents
}, { timestamps: true })

// Explicitly type the model using mongoose.Model interface
const UserRequest: Model<IUserRequest> = mongoose.models.UserRequest || mongoose.model<IUserRequest>('UserRequest', userRequestSchema);

export default UserRequest;
//