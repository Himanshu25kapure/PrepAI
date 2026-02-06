import express from 'express';
import {
    getTopics,
    getTopic,
    createTopic,
    updateTopic,
    deleteTopic,
    getTopicProgress,
    updateTopicProgress,
    getTopicStats
} from '../controllers/topicController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getTopics);
router.get('/progress', protect, getTopicProgress);
router.get('/stats', protect, getTopicStats);
router.get('/:id', getTopic);
router.put('/:id/progress', protect, updateTopicProgress);

// Admin routes
router.post('/', protect, adminOnly, createTopic);
router.put('/:id', protect, adminOnly, updateTopic);
router.delete('/:id', protect, adminOnly, deleteTopic);

export default router;
