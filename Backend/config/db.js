import mongoose from 'mongoose';

/**
 * Connects the app to MongoDB using the MONGO_URI from the .env file.
 * If the connection fails we print a helpful message and stop the server.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quizify';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000 // give up after 8 seconds instead of hanging
    });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('\nCould not connect to MongoDB.');
    console.error(`Reason: ${error.message}`);
    console.error('Check that MongoDB is running and that MONGO_URI in server/.env is correct.\n');
    process.exit(1);
  }
};

export default connectDB;
