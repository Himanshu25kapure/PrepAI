import express from 'express';
import { getPlatformStats, getUserActivity } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, adminOnly);

router.get('/stats', getPlatformStats);
router.get('/users/activity', getUserActivity);

export default router;
