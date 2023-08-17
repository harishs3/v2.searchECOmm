import mongoose, { Document, Model, Schema } from 'mongoose';

interface IUserRequest extends Document {
  email: string;
  query: string;
  results: any[];
}

const userRequestSchema: Schema<IUserRequest> = new mongoose.Schema({
  email: String,
  query: String,
  results: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }]
}, { timestamps: true });

/*
// Explicitly type the model using mongoose.Model interface
const UserRequest: Model<IUserRequest> = mongoose.models.UserRequest || mongoose.model<IUserRequest>('UserRequest', userRequestSchema);

export default UserRequest;
//

*/
let UserRequest: mongoose.Model<any>;

try {
  UserRequest = mongoose.model<IUserRequest>('UserRequest');
} catch {
  UserRequest = mongoose.model<IUserRequest>('UserRequest', userRequestSchema);
}

export default UserRequest;
