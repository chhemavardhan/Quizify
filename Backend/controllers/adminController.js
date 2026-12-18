import Quiz from '../models/Quiz.js';
import User from '../models/User.js';
import Result from '../models/Result.js';
import validateQuiz from '../utils/validateQuiz.js';

// @route GET /api/admin/stats
export const getAdminStats = async (req, res, next) => {
  try {
    const [totalUsers, totalQuizzes, totalAttempts, avgRows, recent, byCategory, popular] = await Promise.all([
      User.countDocuments(),
      Quiz.countDocuments(),
      Result.countDocuments(),
      Result.aggregate([{ $group: { _id: null, avg: { $avg: '$percentage' } } }]),
      Result.find().select('-review').sort({ createdAt: -1 }).limit(6).populate('user', 'name').lean(),
      Quiz.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Result.aggregate([
        { $group: { _id: '$quiz', title: { $first: '$quizTitle' }, attempts: { $sum: 1 } } },
        { $sort: { attempts: -1 } },
        { $limit: 5 }
      ])
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalQuizzes,
        totalAttempts,
        avgPercentage: avgRows.length ? Math.round(avgRows[0].avg) : 0,
        recent,
        quizzesByCategory: byCategory.map((c) => ({ category: c._id, count: c.count })),
        popularQuizzes: popular.map((p) => ({ quizId: p._id, title: p.title, attempts: p.attempts }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/quizzes - every quiz (published or not)
export const getAllQuizzes = async (req, res, next) => {
  try {
    const [quizzes, attempts] = await Promise.all([
      Quiz.find().sort({ createdAt: -1 }).lean(),
      Result.aggregate([{ $group: { _id: '$quiz', count: { $sum: 1 } } }])
    ]);
    const attemptMap = new Map(attempts.map((a) => [String(a._id), a.count]));

    const data = quizzes.map(({ questions, ...rest }) => ({
      ...rest,
      questionCount: questions.length,
      attempts: attemptMap.get(String(rest._id)) || 0
    }));
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/quizzes/:id - full quiz including the correct answers
export const getQuizForEdit = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id).lean();
    if (!quiz) {
      res.status(404);
      throw new Error('Quiz not found');
    }
    res.json({ success: true, data: quiz });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/admin/quizzes
export const createQuiz = async (req, res, next) => {
  try {
    const { error, data } = validateQuiz(req.body);
    if (error) {
      res.status(400);
      throw new Error(error);
    }

    const quiz = await Quiz.create({ ...data, createdBy: req.user._id });
    res.status(201).json({ success: true, message: 'Quiz created', data: quiz });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/admin/quizzes/:id
export const updateQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      res.status(404);
      throw new Error('Quiz not found');
    }

    const { error, data } = validateQuiz(req.body);
    if (error) {
      res.status(400);
      throw new Error(error);
    }

    Object.assign(quiz, data);
    await quiz.save();
    res.json({ success: true, message: 'Quiz updated', data: quiz });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/admin/quizzes/:id/publish - show or hide a quiz
export const togglePublish = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      res.status(404);
      throw new Error('Quiz not found');
    }
    quiz.isPublished = !quiz.isPublished;
    await quiz.save();
    res.json({ success: true, message: quiz.isPublished ? 'Quiz published' : 'Quiz hidden', data: { _id: quiz._id, isPublished: quiz.isPublished } });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/admin/quizzes/:id
export const deleteQuiz = async (req, res, next) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      res.status(404);
      throw new Error('Quiz not found');
    }
    await Result.deleteMany({ quiz: quiz._id }); // remove its results too
    await quiz.deleteOne();
    res.json({ success: true, message: 'Quiz deleted' });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/users
export const getUsers = async (req, res, next) => {
  try {
    const [users, stats] = await Promise.all([
      User.find().sort({ createdAt: -1 }).lean(),
      Result.aggregate([{ $group: { _id: '$user', attempts: { $sum: 1 }, points: { $sum: '$points' } } }])
    ]);
    const statMap = new Map(stats.map((s) => [String(s._id), s]));

    const data = users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
      attempts: statMap.get(String(u._id))?.attempts || 0,
      points: statMap.get(String(u._id))?.points || 0
    }));
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};

// @route PATCH /api/admin/users/:id/role
export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      res.status(400);
      throw new Error('Role must be "user" or "admin"');
    }
    if (String(req.params.id) === String(req.user._id)) {
      res.status(400);
      throw new Error('You cannot change your own role');
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    user.role = role;
    await user.save();
    res.json({ success: true, message: 'Role updated', data: { _id: user._id, role: user.role } });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/admin/users/:id
export const deleteUser = async (req, res, next) => {
  try {
    if (String(req.params.id) === String(req.user._id)) {
      res.status(400);
      throw new Error('You cannot delete your own account');
    }
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    await Result.deleteMany({ user: user._id });
    await user.deleteOne();
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};
