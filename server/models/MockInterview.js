import mongoose from 'mongoose';

const mockInterviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    scheduledAt: {
        type: Date,
        required: true
    },
    type: {
        type: String,
        enum: ['hr', 'technical', 'dsa', 'system-design', 'behavioral'],
        required: true
    },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled', 'missed'],
        default: 'scheduled'
    },
    duration: {
        type: Number, // in minutes
        default: 60
    },
    company: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company'
    },
    feedback: {
        type: String
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    strengths: [{
        type: String
    }],
    weaknesses: [{
        type: String
    }],
    notes: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for querying upcoming interviews
mockInterviewSchema.index({ user: 1, scheduledAt: 1 });

const MockInterview = mongoose.model('MockInterview', mockInterviewSchema);
export default MockInterview;
