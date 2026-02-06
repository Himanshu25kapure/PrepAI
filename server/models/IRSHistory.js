import mongoose from 'mongoose';

const irsHistorySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    overallScore: {
        type: Number,
        min: 0,
        max: 100
    },
    dsaScore: {
        type: Number,
        min: 0,
        max: 100
    },
    coreScore: {
        type: Number,
        min: 0,
        max: 100
    },
    behavioralScore: {
        type: Number,
        min: 0,
        max: 100
    },
    mockScore: {
        type: Number,
        min: 0,
        max: 100
    },
    streakScore: {
        type: Number,
        min: 0,
        max: 100
    },
    breakdown: {
        topicsCompleted: Number,
        totalTopics: Number,
        mockInterviewsCompleted: Number,
        averageMockRating: Number,
        currentStreak: Number
    }
});

// Index for querying user's IRS history
irsHistorySchema.index({ user: 1, date: -1 });

const IRSHistory = mongoose.model('IRSHistory', irsHistorySchema);
export default IRSHistory;
