import mongoose from 'mongoose';

const connectDB = async () => {
  console.log('🚀 Attempting to connect to MongoDB...');
  try {
    const uri = process.env.MONGO_URI;
    console.log(`📡 URI: ${uri}`);
    
    if (!uri || uri.includes('YOUR_PASSWORD_HERE')) {
      console.warn('⚠️ MongoDB URI not configured properly in .env.');
      return;
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
