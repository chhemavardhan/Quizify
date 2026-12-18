import Result from '../models/Result.js';

// Ranks every user by total points and returns the list (highest first)
const getRankedTotals = () =>
  Result.aggregate([
    { $group: { _id: '$user', totalPoints: { $sum: '$points' } } },
    { $sort: { totalPoints: -1 } }
  ]);

// @route GET /api/results/my  (private) - history of the logged in user
export const getMyResults = async (req, res, next) => {
  try {
    const results = await Result.find({ user: req.user._id })
      .select('-review')
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    res.json({ success: true, count: results.length, data: results });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/results/stats  (private) - numbers for the dashboard
export const getMyStats = async (req, res, next) => {
  try {
    const results = await Result.find({ user: req.user._id }).select('-review').sort({ createdAt: -1 }).lean();

    const quizzesTaken = results.length;
    const totalPoints = results.reduce((sum, r) => sum + r.points, 0);
    const avgScore = quizzesTaken ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / quizzesTaken) : 0;
    const bestScore = quizzesTaken ? Math.max(...results.map((r) => r.percentage)) : 0;

    // Average score for each category (for the progress bars)
    const byCategory = {};
    results.forEach((r) => {
      if (!byCategory[r.category]) byCategory[r.category] = { total: 0, count: 0 };
      byCategory[r.category].total += r.percentage;
      byCategory[r.category].count += 1;
    });
    const categoryStats = Object.entries(byCategory).map(([category, v]) => ({
      category,
      attempts: v.count,
      average: Math.round(v.total / v.count)
    }));

    // Position on the leaderboard (0 when the user has not played yet)
    const ranked = await getRankedTotals();
    const index = ranked.findIndex((r) => String(r._id) === String(req.user._id));

    res.json({
      success: true,
      data: {
        quizzesTaken,
        totalPoints,
        avgScore,
        bestScore,
        rank: index === -1 ? 0 : index + 1,
        totalPlayers: ranked.length,
        categoryStats,
        recent: results.slice(0, 5)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/results/:id  (private) - one result with the answer review
export const getResultById = async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id).lean();

    if (!result) {
      res.status(404);
      throw new Error('Result not found');
    }

    const isOwner = String(result.user) === String(req.user._id);
    if (!isOwner && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('You cannot view this result');
    }

    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};
