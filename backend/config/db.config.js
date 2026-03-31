import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/Email_Verification_System';
    
    if (!process.env.MONGO_URI) {
      console.warn('MONGO_URI not found in environment variables, using default connection string');
    }
    
    console.log('Attempting to connect to MongoDB...');
    await mongoose.connect(mongoURI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};