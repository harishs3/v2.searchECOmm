import mongoose from 'mongoose'
const Schema = mongoose.Schema;

// Define User Schema
const UserSchema = new Schema({
    name: String,
    sub: String,
    email: String,
    isSignedUp: Boolean,
    planType: String,
    isPaid: Boolean,
    phone: Number,
    birthday: Date,
  
});

let User: mongoose.Model<any>;

  try {
    User = mongoose.model('User');
} catch {
    User = mongoose.model('User', UserSchema);
}
export default User;