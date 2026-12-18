import Quiz from '../models/Quiz.js';
import Result from '../models/Result.js';
import gradeQuiz from '../utils/gradeQuiz.js';
import { CATEGORIES } from '../config/constants.js';

// Turns a quiz document into a light version for list pages
const toListItem = (quiz) => {
  const { questions, ...rest } = quiz;
  return { ...rest, questionCount: questions.length };
};

// Escape special characters so a search text cannot break the regular expression
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @route GET /api/quizzes/categories  (private)
export const getCategories = async (req, res, next) => {
  try {
    const counts = await Quiz.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    const countMap = new Map(counts.map((c) => [c._id, c.count]));

    const data = CATEGORIES.map((c) => ({ ...c, quizCount: countMap.get(c.name) || 0 }));
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/quizzes?category=&difficulty=&search=  (private)
export const getQuizzes = async (req, res, next) => {
  try {
    const filter = { isPublished: true };
    const { category, difficulty, search } = req.query;

    if (category) filter.category = String(category);
    if (difficulty) filter.difficulty = String(difficulty);
    if (search) filter.title = { $regex: escapeRegex(String(search).trim()), $options: 'i' };

    const quizzes = await Quiz.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: quizzes.length, data: quizzes.map(toListItem) });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/quizzes/:id  (private) - questions WITHOUT the correct answers
export const getQuizById = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).lean();

    if (!quiz || !quiz.isPublished) {
      res.status(404);
      throw new Error('Quiz not found');
    }

    const safeQuestions = quiz.questions.map((q) => ({ _id: q._id, text: q.text, options: q.options }));
    res.json({ success: true, data: { ...quiz, questions: safeQuestions } });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/quizzes/:id/check  (private) - instant feedback for one question
export const checkAnswer = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).lean();
    if (!quiz || !quiz.isPublished) {
      res.status(404);
      throw new Error('Quiz not found');
    }

    const { questionId, selected } = req.body;
    const question = quiz.questions.find((q) => String(q._id) === String(questionId));
    if (!question) {
      res.status(404);
      throw new Error('Question not found');
    }

    res.json({
      success: true,
      data: {
        isCorrect: Number(selected) === question.correctIndex,
        correctIndex: question.correctIndex,
        explanation: question.explanation || ''
      }
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/quizzes/:id/submit  (private) - grade the attempt and save the result
export const submitQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz || !quiz.isPublished) {
      res.status(404);
      throw new Error('Quiz not found');
    }

    const { answers, timeTaken } = req.body;
    const graded = gradeQuiz(quiz, answers);

    // Keep the time inside a sensible range (0 .. time limit + 10 seconds)
    const maxSeconds = quiz.timeLimit * 60 + 10;
    const seconds = Math.min(Math.max(Math.round(Number(timeTaken) || 0), 0), maxSeconds);

    const result = await Result.create({
      user: req.user._id,
      quiz: quiz._id,
      quizTitle: quiz.title,
      category: quiz.category,
      difficulty: quiz.difficulty,
      score: graded.score,
      totalQuestions: graded.totalQuestions,
      percentage: graded.percentage,
      points: graded.points,
      timeTaken: seconds,
      review: graded.review
    });

    res.status(201).json({
      success: true,
      message: 'Quiz submitted',
      data: { resultId: result._id, score: result.score, totalQuestions: result.totalQuestions, percentage: result.percentage, points: result.points }
    });
  } catch (error) {
    next(error);
  }
};
