import Topic from '../models/Topic.js';
import TopicProgress from '../models/TopicProgress.js';

// @desc    Get all topics
// @route   GET /api/topics
// @access  Public
export const getTopics = async (req, res) => {
    try {
        const { category, difficulty } = req.query;
        let query = {};

        if (category) query.category = category;
        if (difficulty) query.difficulty = difficulty;

        const topics = await Topic.find(query).sort({ order: 1, name: 1 });
        res.json({ success: true, count: topics.length, topics });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single topic
// @route   GET /api/topics/:id
// @access  Public
export const getTopic = async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id);

        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        res.json({ success: true, topic });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create topic
// @route   POST /api/topics
// @access  Private/Admin
export const createTopic = async (req, res) => {
    try {
        const topic = await Topic.create(req.body);
        res.status(201).json({ success: true, topic });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update topic
// @route   PUT /api/topics/:id
// @access  Private/Admin
export const updateTopic = async (req, res) => {
    try {
        const topic = await Topic.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        res.json({ success: true, topic });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete topic
// @route   DELETE /api/topics/:id
// @access  Private/Admin
export const deleteTopic = async (req, res) => {
    try {
        const topic = await Topic.findById(req.params.id);

        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        await topic.deleteOne();
        // Also delete all progress records for this topic
        await TopicProgress.deleteMany({ topic: req.params.id });

        res.json({ success: true, message: 'Topic deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's topic progress
// @route   GET /api/topics/progress
// @access  Private
export const getTopicProgress = async (req, res) => {
    try {
        const topics = await Topic.find().sort({ order: 1, name: 1 });
        const progress = await TopicProgress.find({ user: req.user._id });

        // Map progress to topics
        const topicsWithProgress = topics.map(topic => {
            const progressRecord = progress.find(
                p => p.topic.toString() === topic._id.toString()
            );

            return {
                ...topic.toObject(),
                progress: progressRecord || {
                    status: 'not-started',
                    timeSpent: 0,
                    notes: ''
                }
            };
        });

        // Calculate stats
        const stats = {
            total: topics.length,
            completed: progress.filter(p => p.status === 'completed').length,
            inProgress: progress.filter(p => p.status === 'in-progress').length,
            notStarted: topics.length - progress.length + progress.filter(p => p.status === 'not-started').length
        };

        res.json({
            success: true,
            topics: topicsWithProgress,
            stats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user's progress on a topic
// @route   PUT /api/topics/:id/progress
// @access  Private
export const updateTopicProgress = async (req, res) => {
    try {
        const { status, timeSpent, notes } = req.body;
        const topicId = req.params.id;

        // Check if topic exists
        const topic = await Topic.findById(topicId);
        if (!topic) {
            return res.status(404).json({ message: 'Topic not found' });
        }

        // Find or create progress record
        let progress = await TopicProgress.findOne({
            user: req.user._id,
            topic: topicId
        });

        if (progress) {
            // Update existing
            if (status) progress.status = status;
            if (timeSpent !== undefined) progress.timeSpent = timeSpent;
            if (notes !== undefined) progress.notes = notes;
            if (status === 'completed') progress.completedAt = new Date();
            progress.lastUpdated = new Date();
            await progress.save();
        } else {
            // Create new
            progress = await TopicProgress.create({
                user: req.user._id,
                topic: topicId,
                status: status || 'in-progress',
                timeSpent: timeSpent || 0,
                notes: notes || '',
                completedAt: status === 'completed' ? new Date() : null
            });
        }

        res.json({ success: true, progress });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get topic statistics by category
// @route   GET /api/topics/stats
// @access  Private
export const getTopicStats = async (req, res) => {
    try {
        const topics = await Topic.find();
        const progress = await TopicProgress.find({ user: req.user._id });

        // Group by category
        const categories = ['dsa', 'core', 'behavioral'];
        const stats = {};

        categories.forEach(category => {
            const categoryTopics = topics.filter(t => t.category === category);
            const categoryProgress = progress.filter(p => {
                const topic = categoryTopics.find(t => t._id.toString() === p.topic.toString());
                return topic !== undefined;
            });

            const completed = categoryProgress.filter(p => p.status === 'completed').length;
            const total = categoryTopics.length;

            stats[category] = {
                total,
                completed,
                inProgress: categoryProgress.filter(p => p.status === 'in-progress').length,
                percentage: total > 0 ? Math.round((completed / total) * 100) : 0
            };
        });

        res.json({ success: true, stats });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
