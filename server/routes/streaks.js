import express from 'express';
import {
    getStreakData,
    markToday,
    getCalendarData,
    getStreakHistory
} from '../controllers/streakController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getStreakData);
router.post('/mark', markToday);
router.get('/calendar', getCalendarData);
router.get('/history', getStreakHistory);

export default router;
