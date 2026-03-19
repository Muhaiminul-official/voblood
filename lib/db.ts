// Simple in-memory database for development
// In production, connect to MongoDB using your MONGODB_URI

export function connectDB() {
  console.log('[v0] In-memory database initialized');
  return Promise.resolve();
}

export function disconnectDB() {
  console.log('[v0] Database disconnected');
  return Promise.resolve();
}

export default connectDB;
