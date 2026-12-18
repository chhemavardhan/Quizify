// Run with:  npm run seed
// Deletes ALL data in the database and adds fresh sample data.
import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import seedDatabase from './utils/seedDatabase.js';

const run = async () => {
  await connectDB();
  try {
    await seedDatabase({ reset: true });
    console.log('\nSeeding finished successfully.');
    console.log(`Admin login: ${process.env.ADMIN_EMAIL || 'admin@quizify.com'} / ${process.env.ADMIN_PASSWORD || 'Admin@123'}`);
    console.log('Demo player login: aarav@quizify.com / Demo@123');
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
