import User from '../models/User.js';
import Quiz from '../models/Quiz.js';
import Result from '../models/Result.js';
import gradeQuiz from './gradeQuiz.js';
import { sampleQuizzes, demoUsers } from './sampleData.js';

// Builds answers where the first "correctCount" questions are right and the rest are wrong
const buildAnswers = (quiz, correctCount) =>
  quiz.questions.map((question, index) => ({
    questionId: question._id,
    selected: index < correctCount ? question.correctIndex : (question.correctIndex + 1) % question.options.length
  }));

/**
 * Fills an empty database with an admin, demo users, sample quizzes and demo results.
 * reset = true removes all existing data first.
 */
const seedDatabase = async ({ reset = false } = {}) => {
  if (reset) {
    await Promise.all([User.deleteMany({}), Quiz.deleteMany({}), Result.deleteMany({})]);
    console.log('Old data removed.');
  }

  // 1. Admin account
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@quizify.com').toLowerCase();
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: process.env.ADMIN_NAME || 'Quizify Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin'
    });
    console.log(`Admin created: ${adminEmail}`);
  }

  // 2. Sample quizzes. Any sample quiz that is missing (by title) is added,
  //    so new sample quizzes also appear in databases that already have data.
  const hadQuizzes = (await Quiz.countDocuments()) > 0;
  const existingTitles = new Set((await Quiz.find().select('title').lean()).map((quiz) => quiz.title));
  const missing = sampleQuizzes.filter((quiz) => !existingTitles.has(quiz.title));

  if (missing.length === 0) return;
  const quizzes = await Quiz.insertMany(missing.map((quiz) => ({ ...quiz, createdBy: admin._id })));
  console.log(`${quizzes.length} sample quizzes added.`);

  // Demo players and results are only created for a brand new database
  if (hadQuizzes) return;

  const players = [];
  for (const demo of demoUsers) {
    let user = await User.findOne({ email: demo.email });
    if (!user) user = await User.create({ ...demo, password: 'Demo@123' });
    players.push(user);
  }

  // Each demo player attempts a few quizzes with different scores
  const resultDocs = [];
  players.forEach((player, playerIndex) => {
    quizzes.slice(0, 4 + (playerIndex % 4)).forEach((quiz, quizIndex) => {
      const total = quiz.questions.length;
      const correct = Math.max(1, Math.min(total, total - ((playerIndex + quizIndex) % 4)));
      const graded = gradeQuiz(quiz, buildAnswers(quiz, correct));

      resultDocs.push({
        user: player._id,
        quiz: quiz._id,
        quizTitle: quiz.title,
        category: quiz.category,
        difficulty: quiz.difficulty,
        score: graded.score,
        totalQuestions: graded.totalQuestions,
        percentage: graded.percentage,
        points: graded.points,
        timeTaken: 60 + ((playerIndex * 37 + quizIndex * 23) % 180),
        review: graded.review
      });
    });
  });
  await Result.insertMany(resultDocs);
  console.log(`${players.length} demo players and ${resultDocs.length} demo results added.`);
};

export default seedDatabase;
