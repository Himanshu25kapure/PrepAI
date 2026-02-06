import mongoose from 'mongoose';

const streakSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    completed: {
        type: Boolean,
        default: true
    },
    activities: [{
        type: String,
        enum: ['dsa', 'mock-interview', 'core-subject', 'behavioral']
    }],
    notes: {
        type: String
    }
});

// Compound index to ensure one streak record per user per date
streakSchema.index({ user: 1, date: 1 }, { unique: true });

// Static method to get current streak
streakSchema.statics.getCurrentStreak = async function (userId) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
        const record = await this.findOne({
            user: userId,
            date: currentDate,
            completed: true
        });

        if (!record) break;

        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
    }

    return streak;
};

// Static method to get longest streak
streakSchema.statics.getLongestStreak = async function (userId) {
    const records = await this.find({
        user: userId,
        completed: true
    }).sort({ date: 1 });

    if (records.length === 0) return 0;

    let maxStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < records.length; i++) {
        const prevDate = new Date(records[i - 1].date);
        const currDate = new Date(records[i].date);

        const diffDays = Math.floor((currDate - prevDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            currentStreak++;
            maxStreak = Math.max(maxStreak, currentStreak);
        } else {
            currentStreak = 1;
        }
    }

    return maxStreak;
};

const Streak = mongoose.model('Streak', streakSchema);
export default Streak;
