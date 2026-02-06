import Topic from '../models/Topic.js';
import TopicProgress from '../models/TopicProgress.js';
import MockInterview from '../models/MockInterview.js';
import Streak from '../models/Streak.js';
import IRSHistory from '../models/IRSHistory.js';

/**
 * Interview Readiness Score (IRS) Calculation Engine
 * 
 * Score Components:
 * - DSA Readiness (40%): Based on DSA topic completion
 * - Mock Performance (30%): Based on mock interview ratings
 * - Consistency (30%): Based on preparation streak
 * 
 * Each component is scored 0-100, then weighted and combined
 */

// Calculate DSA Score
const calculateDSAScore = async (userId) => {
    const dsaTopics = await Topic.find({ category: 'dsa' });
    const dsaProgress = await TopicProgress.find({
        user: userId,
        topic: { $in: dsaTopics.map(t => t._id) },
        status: 'completed'
    });

    const total = dsaTopics.length;
    const completed = dsaProgress.length;

    return total > 0 ? Math.round((completed / total) * 100) : 0;
};

// Calculate Core Subjects Score
const calculateCoreScore = async (userId) => {
    const coreTopics = await Topic.find({ category: 'core' });
    const coreProgress = await TopicProgress.find({
        user: userId,
        topic: { $in: coreTopics.map(t => t._id) },
        status: 'completed'
    });

    const total = coreTopics.length;
    const completed = coreProgress.length;

    return total > 0 ? Math.round((completed / total) * 100) : 0;
};

// Calculate Behavioral Score
const calculateBehavioralScore = async (userId) => {
    // Combine behavioral topic completion with HR mock ratings
    const behavioralTopics = await Topic.find({ category: 'behavioral' });
    const behavioralProgress = await TopicProgress.find({
        user: userId,
        topic: { $in: behavioralTopics.map(t => t._id) },
        status: 'completed'
    });

    const hrMocks = await MockInterview.find({
        user: userId,
        type: { $in: ['hr', 'behavioral'] },
        status: 'completed',
        rating: { $exists: true }
    });

    // Topic completion (50% of behavioral score)
    const topicTotal = behavioralTopics.length;
    const topicCompleted = behavioralProgress.length;
    const topicScore = topicTotal > 0 ? (topicCompleted / topicTotal) * 100 : 0;

    // HR mock ratings (50% of behavioral score)
    const avgRating = hrMocks.length > 0
        ? hrMocks.reduce((sum, m) => sum + m.rating, 0) / hrMocks.length
        : 0;
    const mockScore = avgRating * 20; // Convert 5-point scale to 100

    // Combine if we have both, otherwise just use what we have
    if (topicTotal > 0 && hrMocks.length > 0) {
        return Math.round((topicScore * 0.5) + (mockScore * 0.5));
    } else if (topicTotal > 0) {
        return Math.round(topicScore);
    } else if (hrMocks.length > 0) {
        return Math.round(mockScore);
    }
    return 0;
};

// Calculate Mock Interview Score
const calculateMockScore = async (userId) => {
    const mocks = await MockInterview.find({
        user: userId,
        status: 'completed',
        rating: { $exists: true }
    });

    if (mocks.length === 0) return 0;

    const avgRating = mocks.reduce((sum, m) => sum + m.rating, 0) / mocks.length;
    return Math.round(avgRating * 20); // Convert 5-point scale to 100
};

// Calculate Streak Score
const calculateStreakScore = async (userId) => {
    const currentStreak = await Streak.getCurrentStreak(userId);

    // 30-day streak = 100 score
    // Score increases linearly up to 30 days
    const score = Math.min(currentStreak / 30, 1) * 100;
    return Math.round(score);
};

// @desc    Get Interview Readiness Score
// @route   GET /api/irs
// @access  Private
export const getIRS = async (req, res) => {
    try {
        const userId = req.user._id;

        // Calculate all component scores
        const dsaScore = await calculateDSAScore(userId);
        const coreScore = await calculateCoreScore(userId);
        const behavioralScore = await calculateBehavioralScore(userId);
        const mockScore = await calculateMockScore(userId);
        const streakScore = await calculateStreakScore(userId);

        // Calculate overall IRS
        // DSA: 40%, Mock: 30%, Streak: 30%
        const overallScore = Math.round(
            (dsaScore * 0.40) + (mockScore * 0.30) + (streakScore * 0.30)
        );

        // Get additional breakdown data
        const dsaTopics = await Topic.find({ category: 'dsa' });
        const allProgress = await TopicProgress.find({ user: userId, status: 'completed' });
        const completedMocks = await MockInterview.countDocuments({
            user: userId,
            status: 'completed'
        });
        const currentStreak = await Streak.getCurrentStreak(userId);

        const irsData = {
            overallScore,
            breakdown: {
                dsaScore,
                coreScore,
                behavioralScore,
                mockScore,
                streakScore
            },
            details: {
                topicsCompleted: allProgress.length,
                totalTopics: await Topic.countDocuments(),
                dsaTopicsCompleted: allProgress.filter(p => {
                    const dsaTopic = dsaTopics.find(t => t._id.toString() === p.topic.toString());
                    return dsaTopic !== undefined;
                }).length,
                totalDSATopics: dsaTopics.length,
                mockInterviewsCompleted: completedMocks,
                currentStreak
            }
        };

        res.json({ success: true, irs: irsData });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get IRS history
// @route   GET /api/irs/history
// @access  Private
export const getIRSHistory = async (req, res) => {
    try {
        const days = parseInt(req.query.days) || 30;

        const history = await IRSHistory.find({
            user: req.user._id
        })
            .sort({ date: -1 })
            .limit(days);

        res.json({ success: true, history: history.reverse() });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Save daily IRS snapshot (called by cron or manually)
// @route   POST /api/irs/snapshot
// @access  Private
export const saveIRSSnapshot = async (req, res) => {
    try {
        const userId = req.user._id;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Check if snapshot already exists for today
        const existing = await IRSHistory.findOne({
            user: userId,
            date: today
        });

        if (existing) {
            return res.json({ success: true, message: 'Snapshot already exists for today', history: existing });
        }

        // Calculate scores
        const dsaScore = await calculateDSAScore(userId);
        const coreScore = await calculateCoreScore(userId);
        const behavioralScore = await calculateBehavioralScore(userId);
        const mockScore = await calculateMockScore(userId);
        const streakScore = await calculateStreakScore(userId);
        const overallScore = Math.round(
            (dsaScore * 0.40) + (mockScore * 0.30) + (streakScore * 0.30)
        );

        // Get breakdown data
        const dsaTopics = await Topic.find({ category: 'dsa' });
        const allProgress = await TopicProgress.find({ user: userId, status: 'completed' });
        const mocks = await MockInterview.find({
            user: userId,
            status: 'completed',
            rating: { $exists: true }
        });
        const currentStreak = await Streak.getCurrentStreak(userId);

        const snapshot = await IRSHistory.create({
            user: userId,
            date: today,
            overallScore,
            dsaScore,
            coreScore,
            behavioralScore,
            mockScore,
            streakScore,
            breakdown: {
                topicsCompleted: allProgress.length,
                totalTopics: await Topic.countDocuments(),
                mockInterviewsCompleted: mocks.length,
                averageMockRating: mocks.length > 0
                    ? mocks.reduce((sum, m) => sum + m.rating, 0) / mocks.length
                    : 0,
                currentStreak
            }
        });

        res.status(201).json({ success: true, history: snapshot });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get weak areas analysis
// @route   GET /api/irs/weak-areas
// @access  Private
export const getWeakAreas = async (req, res) => {
    try {
        const userId = req.user._id;

        // Analyze topic progress
        const topics = await Topic.find();
        const progress = await TopicProgress.find({ user: userId });

        const weakAreas = [];

        // Find incomplete topics by category
        const categories = ['dsa', 'core', 'behavioral'];

        for (const category of categories) {
            const categoryTopics = topics.filter(t => t.category === category);
            const categoryProgress = progress.filter(p => {
                const topic = categoryTopics.find(t => t._id.toString() === p.topic.toString());
                return topic && p.status !== 'completed';
            });

            const notStarted = categoryTopics.filter(t => {
                const hasProgress = progress.find(p => p.topic.toString() === t._id.toString());
                return !hasProgress;
            });

            const completion = categoryTopics.length > 0
                ? ((categoryTopics.length - notStarted.length - categoryProgress.length) / categoryTopics.length) * 100
                : 100;

            if (completion < 50) {
                weakAreas.push({
                    area: category,
                    completion: Math.round(completion),
                    suggestion: `Focus on completing ${category.toUpperCase()} topics. You have ${notStarted.length} topics not started yet.`
                });
            }
        }

        // Analyze mock interview performance
        const mocks = await MockInterview.find({
            user: userId,
            status: 'completed',
            rating: { $exists: true }
        });

        const mockTypes = ['hr', 'technical', 'dsa', 'behavioral'];
        for (const type of mockTypes) {
            const typeMocks = mocks.filter(m => m.type === type);
            if (typeMocks.length > 0) {
                const avgRating = typeMocks.reduce((sum, m) => sum + m.rating, 0) / typeMocks.length;
                if (avgRating < 3) {
                    weakAreas.push({
                        area: `${type} interviews`,
                        score: Math.round(avgRating * 20),
                        suggestion: `Your ${type} interview performance is below average. Schedule more practice sessions.`
                    });
                }
            }
        }

        // Check streak consistency
        const currentStreak = await Streak.getCurrentStreak(userId);
        if (currentStreak < 7) {
            weakAreas.push({
                area: 'consistency',
                currentStreak,
                suggestion: 'Your preparation streak is low. Try to maintain a daily study habit for better results.'
            });
        }

        res.json({ success: true, weakAreas });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
