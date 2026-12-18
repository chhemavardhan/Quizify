import mongoose from 'mongoose';
import { CATEGORY_NAMES, DIFFICULTIES } from '../config/constants.js';

// A single multiple-choice question stored inside a quiz
const questionSchema = new mongoose.Schema({
  text: { type: String, required: [true, 'Question text is required'], trim: true, maxlength: 500 },
  options: { type: [String], default: [] },
  correctIndex: { type: Number, required: true, min: 0 }, // position of the right option
  explanation: { type: String, trim: true, default: '', maxlength: 500 }
});

const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Quiz title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [100, 'Title cannot be longer than 100 characters']
    },
    description: { type: String, trim: true, default: '', maxlength: 500 },
    category: { type: String, required: [true, 'Category is required'], enum: CATEGORY_NAMES },
    difficulty: { type: String, enum: DIFFICULTIES, default: 'easy' },
    timeLimit: { type: Number, required: true, min: 1, max: 180, default: 5 }, // minutes
    questions: { type: [questionSchema], default: [] },
    isPublished: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', quizSchema);
