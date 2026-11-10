import mongoose from 'mongoose';

// Server-only module. Never import this from a browser-rendered page.
let pendingConnection: Promise<typeof mongoose> | null = null;
export default async function dbConnect() {
  if (typeof window !== 'undefined') throw new Error('Database access is server-only');
  if (mongoose.connection.readyState === 1) return mongoose;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI must be configured on the server');
  if (!pendingConnection) {
    pendingConnection = mongoose.connect(uri).catch(() => {
      pendingConnection = null;
      throw new Error('Database connection failed');
    });
  }
  return pendingConnection;
}
