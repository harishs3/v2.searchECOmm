import mongoose from 'mongoose';

const userRequestSchema = new mongoose.Schema({
  email: String,
  query: String,
  results: [Object] // You can adjust the schema based on your data structure
});

const UserRequest = mongoose.models.UserRequest || mongoose.model('UserRequest', userRequestSchema);

export default UserRequest;
