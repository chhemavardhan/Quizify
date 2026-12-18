import express from 'express';
import { getMyResults, getMyStats, getResultById } from '../controllers/resultController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/my', getMyResults);
router.get('/stats', getMyStats);
router.get('/:id', getResultById);

export default router;
