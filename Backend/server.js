// "dotenv/config" must be imported first so process.env is ready for every other file
import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';
import seedDatabase from './utils/seedDatabase.js';

// Safe defaults so the project still starts if the .env file is missing
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'quizify_development_secret_change_me';
  console.warn('Warning: JWT_SECRET is not set in server/.env. Using a development secret.');
}

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  // Add sample data on the first run (set AUTO_SEED=false in .env to disable)
  if (process.env.AUTO_SEED !== 'false') {
    try {
      await seedDatabase();
    } catch (error) {
      console.error(`Auto seed skipped: ${error.message}`);
    }
  }

  const server = app.listen(PORT, () => {
    console.log(`Quizify API running in ${process.env.NODE_ENV || 'development'} mode on http://localhost:${PORT}`);
  });

  // Friendly message when the port is already used
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Close the other program or change PORT in server/.env`);
    } else {
      console.error(error.message);
    }
    process.exit(1);
  });
};

startServer();
