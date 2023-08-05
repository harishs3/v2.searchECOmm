import mongoose from 'mongoose';
import { ConnectOptions } from 'mongoose';
const dbURI = 'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@eco-cluster.jiamihu.mongodb.net/'//'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@cluster01.nx3olbr.mongodb.net/?retryWrites=true&w=majority';


const connection: { isConnected?: number } = {};

async function dbConnect() {
  if (connection.isConnected) {
    return;
  }

  try {
    mongoose.connect(dbURI)
      .then(() => console.log('Connected to DB and listening on port 5500'))
      .catch((err) => console.log(err));
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

export default dbConnect;
