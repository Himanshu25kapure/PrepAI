import express from 'express';
import {
    getMockInterviews,
    getUpcomingMocks,
    getMockInterview,
    scheduleMock,
    updateMock,
    deleteMock,
    getMockStats
} from '../controllers/mockController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getMockInterviews);
router.get('/upcoming', getUpcomingMocks);
router.get('/stats', getMockStats);
router.get('/:id', getMockInterview);
router.post('/', scheduleMock);
router.put('/:id', updateMock);
router.delete('/:id', deleteMock);

export default router;
