import mongoose from 'mongoose';
const dbURI = 'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@eco-cluster.jiamihu.mongodb.net/'//'mongodb+srv://harishs:k0IzPKGQpvZNmcRq@cluster01.nx3olbr.mongodb.net/?retryWrites=true&w=majority';


const connection: { isConnected?: number } = {};
async function dbConnect() {
  if (connection.isConnected) {
    return;
  }

  try {
    await mongoose.connect(dbURI);
    connection.isConnected = mongoose.connections[0].readyState;
    console.log('Connected to DB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

export default dbConnect;
