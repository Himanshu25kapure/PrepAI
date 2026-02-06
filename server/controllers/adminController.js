import User from '../models/User.js';
import Company from '../models/Company.js';
import Topic from '../models/Topic.js';
import TopicProgress from '../models/TopicProgress.js';
import MockInterview from '../models/MockInterview.js';
import Streak from '../models/Streak.js';

// @desc    Get platform statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getPlatformStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'student' });
        const totalCompanies = await Company.countDocuments();
        const totalTopics = await Topic.countDocuments();
        const totalMockInterviews = await MockInterview.countDocuments({ status: 'completed' });

        // Get recent registrations (last 7 days)
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const recentUsers = await User.countDocuments({
            role: 'student',
            createdAt: { $gte: weekAgo }
        });

        // Get topic distribution
        const topicsByCategory = await Topic.aggregate([
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        // Get active users (users with any activity in last 7 days)
        const activeStreaks = await Streak.distinct('user', {
            date: { $gte: weekAgo }
        });

        // Get company type distribution
        const companiesByType = await Company.aggregate([
            { $group: { _id: '$type', count: { $sum: 1 } } }
        ]);

        res.json({
            success: true,
            stats: {
                users: {
                    total: totalUsers,
                    recentSignups: recentUsers,
                    activeThisWeek: activeStreaks.length
                },
                content: {
                    companies: totalCompanies,
                    topics: totalTopics,
                    topicsByCategory: topicsByCategory.reduce((acc, curr) => {
                        acc[curr._id] = curr.count;
                        return acc;
                    }, {}),
                    companiesByType: companiesByType.reduce((acc, curr) => {
                        acc[curr._id] = curr.count;
                        return acc;
                    }, {})
                },
                activity: {
                    totalMockInterviews
                }
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user activity report
// @route   GET /api/admin/users/activity
// @access  Private/Admin
export const getUserActivity = async (req, res) => {
    try {
        const users = await User.find({ role: 'student' })
            .select('name email createdAt')
            .sort({ createdAt: -1 })
            .limit(50);

        // Get activity data for each user
        const usersWithActivity = await Promise.all(
            users.map(async (user) => {
                const topicsCompleted = await TopicProgress.countDocuments({
                    user: user._id,
                    status: 'completed'
                });

                const mocksCompleted = await MockInterview.countDocuments({
                    user: user._id,
                    status: 'completed'
                });

                const currentStreak = await Streak.getCurrentStreak(user._id);

                return {
                    ...user.toObject(),
                    activity: {
                        topicsCompleted,
                        mocksCompleted,
                        currentStreak
                    }
                };
            })
        );

        res.json({ success: true, users: usersWithActivity });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
