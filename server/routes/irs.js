import express from 'express';
import {
    getIRS,
    getIRSHistory,
    saveIRSSnapshot,
    getWeakAreas
} from '../controllers/irsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getIRS);
router.get('/history', getIRSHistory);
router.post('/snapshot', saveIRSSnapshot);
router.get('/weak-areas', getWeakAreas);

export default router;
