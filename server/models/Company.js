import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Company name is required'],
        unique: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['service', 'product'],
        required: true
    },
    logo: {
        type: String,
        default: ''
    },
    requiredSkills: [{
        type: String,
        trim: true
    }],
    dsaWeightage: {
        type: Number,
        min: 0,
        max: 100,
        default: 50
    },
    rounds: [{
        name: {
            type: String,
            required: true
        },
        type: {
            type: String,
            enum: ['technical', 'hr', 'dsa', 'system-design', 'coding'],
            required: true
        },
        description: String,
        duration: Number // in minutes
    }],
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    },
    avgPackage: {
        type: String
    },
    description: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Company = mongoose.model('Company', companySchema);
export default Company;
