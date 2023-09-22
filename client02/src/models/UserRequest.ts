import mongoose, { Document, Model, Schema } from 'mongoose';

interface IUserRequest extends Document {
  email: string;
  query: string;
  results: any[];
  overallScores: any[];

}

const userRequestSchema: Schema<IUserRequest> = new mongoose.Schema({
  email: String,
  query: String,
  results: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }]
  //results: [
    //{
      //product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      //overallScore: {type: mongoose.Schema.Types.Number},
    //}
  //],

}, { timestamps: true });



let UserRequest: mongoose.Model<any>;

try {
  UserRequest = mongoose.model<IUserRequest>('UserRequest');
} catch {
  UserRequest = mongoose.model<IUserRequest>('UserRequest', userRequestSchema);
}

export default UserRequest;
