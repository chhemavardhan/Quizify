import mongoose from 'mongoose';

// Snapshot of each question at the time the quiz was taken (used for the review page)
const reviewSchema = new mongoose.Schema(
  {
    question: String,
    options: [String],
    selected: Number, // -1 means the question was skipped
    correctIndex: Number,
    explanation: String,
    isCorrect: Boolean
  },
  { _id: false }
);

const resultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true, index: true },
    quizTitle: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, default: 'easy' },
    score: { type: Number, required: true }, // number of correct answers
    totalQuestions: { type: Number, required: true },
    percentage: { type: Number, required: true },
    points: { type: Number, required: true },
    timeTaken: { type: Number, default: 0 }, // seconds
    review: [reviewSchema]
  },
  { timestamps: true }
);

export default mongoose.model('Result', resultSchema);
