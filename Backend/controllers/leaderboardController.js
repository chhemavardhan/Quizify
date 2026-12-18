import mongoose from 'mongoose';
import Result from '../models/Result.js';

// @route GET /api/leaderboard?quiz=<quizId>&limit=20  (private)
// Without "quiz": total points of every user. With "quiz": best attempt of every user.
export const getLeaderboard = async (req, res, next) => {
  try {
    const { quiz } = req.query;
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);

    const match = {};
    if (quiz) {
      if (!mongoose.isValidObjectId(quiz)) {
        res.status(400);
        throw new Error('Invalid quiz id');
      }
      match.quiz = new mongoose.Types.ObjectId(String(quiz));
    }

    const rows = await Result.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$user',
          totalPoints: quiz ? { $max: '$points' } : { $sum: '$points' },
          quizzesTaken: { $sum: 1 },
          avgPercentage: { $avg: '$percentage' },
          bestPercentage: { $max: '$percentage' }
        }
      },
      { $sort: { totalPoints: -1, avgPercentage: -1 } },
      { $limit: limit },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          userId: '$_id',
          name: '$user.name',
          totalPoints: 1,
          quizzesTaken: 1,
          bestPercentage: 1,
          avgPercentage: { $round: ['$avgPercentage', 0] }
        }
      }
    ]);

    const data = rows.map((row, i) => ({ ...row, rank: i + 1 }));
    res.json({ success: true, count: data.length, data });
  } catch (error) {
    next(error);
  }
};
