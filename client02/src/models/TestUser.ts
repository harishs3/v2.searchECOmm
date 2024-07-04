import mongoose from 'mongoose'
const Schema = mongoose.Schema;

// Define User Schema
const TestUserSchema = new Schema({
    name: String,
    sub: String,
    email: String,
    isSignedUp: Boolean,
    planType: String,
    isPaid: Boolean,
    phone: Number,
    birthday: Date,
  
});

let TestUser: mongoose.Model<any>;

  try {
    TestUser = mongoose.model('TestUser');
} catch {
    TestUser = mongoose.model('TestUser', TestUserSchema);
}
export default TestUser;