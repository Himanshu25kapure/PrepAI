import mongoose from 'mongoose';

const topicProgressSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    topic: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Topic',
        required: true
    },
    status: {
        type: String,
        enum: ['not-started', 'in-progress', 'completed'],
        default: 'not-started'
    },
    timeSpent: {
        type: Number, // in minutes
        default: 0
    },
    completedAt: {
        type: Date
    },
    notes: {
        type: String
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
});

// Compound index to ensure one progress record per user per topic
topicProgressSchema.index({ user: 1, topic: 1 }, { unique: true });

const TopicProgress = mongoose.model('TopicProgress', topicProgressSchema);
export default TopicProgress;
