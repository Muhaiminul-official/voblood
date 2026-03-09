import mongoose from 'mongoose';

const MONGODB_URI: string = process.env.MONGODB_URI || '';

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    console.log('[v0] MongoDB is already connected');
    return;
  }

  if (!MONGODB_URI) {
    console.warn('[v0] MONGODB_URI is not defined. Please set it in your environment variables.');
    console.warn('[v0] Database operations will fail until MONGODB_URI is configured.');
    return;
  }

  try {
    const db = await mongoose.connect(MONGODB_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log('[v0] MongoDB connected successfully');
    return db;
  } catch (error) {
    console.error('[v0] MongoDB connection error:', error);
    isConnected = false;
    throw error;
  }
}

export async function disconnectDB() {
  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('MongoDB disconnection error:', error);
    throw error;
  }
}

export default connectDB;
