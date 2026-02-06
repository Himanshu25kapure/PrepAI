import Streak from '../models/Streak.js';

// @desc    Get user's streak data
// @route   GET /api/streaks
// @access  Private
export const getStreakData = async (req, res) => {
    try {
        const currentStreak = await Streak.getCurrentStreak(req.user._id);
        const longestStreak = await Streak.getLongestStreak(req.user._id);

        // Get today's status
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayRecord = await Streak.findOne({
            user: req.user._id,
            date: today
        });

        res.json({
            success: true,
            currentStreak,
            longestStreak,
            todayCompleted: todayRecord?.completed || false
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark today as completed
// @route   POST /api/streaks/mark
// @access  Private
export const markToday = async (req, res) => {
    try {
        const { activities, notes } = req.body;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Find or create today's record
        let streak = await Streak.findOne({
            user: req.user._id,
            date: today
        });

        if (streak) {
            streak.completed = true;
            if (activities) streak.activities = activities;
            if (notes) streak.notes = notes;
            await streak.save();
        } else {
            streak = await Streak.create({
                user: req.user._id,
                date: today,
                completed: true,
                activities: activities || [],
                notes: notes || ''
            });
        }

        const currentStreak = await Streak.getCurrentStreak(req.user._id);
        const longestStreak = await Streak.getLongestStreak(req.user._id);

        res.json({
            success: true,
            streak,
            currentStreak,
            longestStreak
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get calendar view data
// @route   GET /api/streaks/calendar
// @access  Private
export const getCalendarData = async (req, res) => {
    try {
        const { month, year } = req.query;

        // Default to current month
        const currentDate = new Date();
        const targetMonth = month ? parseInt(month) : currentDate.getMonth();
        const targetYear = year ? parseInt(year) : currentDate.getFullYear();

        // Get start and end of month
        const startDate = new Date(targetYear, targetMonth, 1);
        const endDate = new Date(targetYear, targetMonth + 1, 0);

        const streaks = await Streak.find({
            user: req.user._id,
            date: {
                $gte: startDate,
                $lte: endDate
            }
        }).sort({ date: 1 });

        // Create calendar data
        const daysInMonth = endDate.getDate();
        const calendarData = [];

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(targetYear, targetMonth, day);
            const streakRecord = streaks.find(s => {
                const sDate = new Date(s.date);
                return sDate.getDate() === day;
            });

            calendarData.push({
                date: date.toISOString().split('T')[0],
                day,
                completed: streakRecord?.completed || false,
                activities: streakRecord?.activities || []
            });
        }

        res.json({
            success: true,
            month: targetMonth,
            year: targetYear,
            calendar: calendarData
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get streak history (last N days)
// @route   GET /api/streaks/history
// @access  Private
export const getStreakHistory = async (req, res) => {
    try {
        const days = parseInt(req.query.days) || 30;

        const endDate = new Date();
        endDate.setHours(23, 59, 59, 999);

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        startDate.setHours(0, 0, 0, 0);

        const streaks = await Streak.find({
            user: req.user._id,
            date: {
                $gte: startDate,
                $lte: endDate
            }
        }).sort({ date: 1 });

        res.json({
            success: true,
            history: streaks,
            totalDays: days,
            activeDays: streaks.filter(s => s.completed).length
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
