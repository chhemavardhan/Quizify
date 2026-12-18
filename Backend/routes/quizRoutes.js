import express from 'express';
import { getCategories, getQuizzes, getQuizById, checkAnswer, submitQuiz } from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // every quiz route needs a logged in user

router.get('/categories', getCategories); // must stay above "/:id"
router.get('/', getQuizzes);
router.get('/:id', getQuizById);
router.post('/:id/check', checkAnswer);
router.post('/:id/submit', submitQuiz);

export default router;
