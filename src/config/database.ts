import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI ?? '';

const DB_NAME = process.env.DB_NAME || 'expressjs-tutorial';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI, { dbName: DB_NAME });
    console.log('Connected to MongoDB!!');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};
