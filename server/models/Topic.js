import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Topic name is required'],
        trim: true
    },
    category: {
        type: String,
        enum: ['dsa', 'core', 'behavioral'],
        required: true
    },
    subcategory: {
        type: String,
        trim: true
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    estimatedHours: {
        type: Number,
        default: 2
    },
    description: {
        type: String
    },
    resources: [{
        title: String,
        url: String,
        type: {
            type: String,
            enum: ['video', 'article', 'practice']
        }
    }],
    order: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Topic = mongoose.model('Topic', topicSchema);
export default Topic;
