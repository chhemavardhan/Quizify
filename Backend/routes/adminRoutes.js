import express from 'express';
import {
  getAdminStats, getAllQuizzes, getQuizForEdit, createQuiz, updateQuiz, togglePublish, deleteQuiz,
  getUsers, updateUserRole, deleteUser
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, adminOnly); // everything below is admin only

router.get('/stats', getAdminStats);

router.route('/quizzes').get(getAllQuizzes).post(createQuiz);
router.route('/quizzes/:id').get(getQuizForEdit).put(updateQuiz).delete(deleteQuiz);
router.patch('/quizzes/:id/publish', togglePublish);

router.get('/users', getUsers);
router.patch('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;
