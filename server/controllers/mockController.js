import MockInterview from '../models/MockInterview.js';

// @desc    Get user's mock interviews
// @route   GET /api/mocks
// @access  Private
export const getMockInterviews = async (req, res) => {
    try {
        const { status, type } = req.query;
        let query = { user: req.user._id };

        if (status) query.status = status;
        if (type) query.type = type;

        const mocks = await MockInterview.find(query)
            .populate('company', 'name type')
            .sort({ scheduledAt: -1 });

        res.json({ success: true, count: mocks.length, mocks });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get upcoming mock interviews
// @route   GET /api/mocks/upcoming
// @access  Private
export const getUpcomingMocks = async (req, res) => {
    try {
        const mocks = await MockInterview.find({
            user: req.user._id,
            status: 'scheduled',
            scheduledAt: { $gte: new Date() }
        })
            .populate('company', 'name type')
            .sort({ scheduledAt: 1 })
            .limit(5);

        res.json({ success: true, mocks });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single mock interview
// @route   GET /api/mocks/:id
// @access  Private
export const getMockInterview = async (req, res) => {
    try {
        const mock = await MockInterview.findOne({
            _id: req.params.id,
            user: req.user._id
        }).populate('company');

        if (!mock) {
            return res.status(404).json({ message: 'Mock interview not found' });
        }

        res.json({ success: true, mock });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Schedule mock interview
// @route   POST /api/mocks
// @access  Private
export const scheduleMock = async (req, res) => {
    try {
        const { title, scheduledAt, type, duration, company, notes } = req.body;

        const mock = await MockInterview.create({
            user: req.user._id,
            title,
            scheduledAt,
            type,
            duration: duration || 60,
            company,
            notes
        });

        const populatedMock = await MockInterview.findById(mock._id)
            .populate('company', 'name type');

        res.status(201).json({ success: true, mock: populatedMock });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update mock interview
// @route   PUT /api/mocks/:id
// @access  Private
export const updateMock = async (req, res) => {
    try {
        let mock = await MockInterview.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!mock) {
            return res.status(404).json({ message: 'Mock interview not found' });
        }

        // Update fields
        const allowedUpdates = [
            'title', 'scheduledAt', 'type', 'status', 'duration',
            'company', 'feedback', 'rating', 'strengths', 'weaknesses', 'notes'
        ];

        allowedUpdates.forEach(field => {
            if (req.body[field] !== undefined) {
                mock[field] = req.body[field];
            }
        });

        await mock.save();

        const updatedMock = await MockInterview.findById(mock._id)
            .populate('company', 'name type');

        res.json({ success: true, mock: updatedMock });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete/Cancel mock interview
// @route   DELETE /api/mocks/:id
// @access  Private
export const deleteMock = async (req, res) => {
    try {
        const mock = await MockInterview.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!mock) {
            return res.status(404).json({ message: 'Mock interview not found' });
        }

        await mock.deleteOne();
        res.json({ success: true, message: 'Mock interview deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get mock interview statistics
// @route   GET /api/mocks/stats
// @access  Private
export const getMockStats = async (req, res) => {
    try {
        const mocks = await MockInterview.find({
            user: req.user._id,
            status: 'completed'
        });

        const totalCompleted = mocks.length;
        const avgRating = totalCompleted > 0
            ? mocks.reduce((sum, m) => sum + (m.rating || 0), 0) / totalCompleted
            : 0;

        // Group by type
        const typeStats = {};
        ['hr', 'technical', 'dsa', 'system-design', 'behavioral'].forEach(type => {
            const typeMocks = mocks.filter(m => m.type === type);
            typeStats[type] = {
                count: typeMocks.length,
                avgRating: typeMocks.length > 0
                    ? typeMocks.reduce((sum, m) => sum + (m.rating || 0), 0) / typeMocks.length
                    : 0
            };
        });

        res.json({
            success: true,
            stats: {
                totalCompleted,
                avgRating: Math.round(avgRating * 10) / 10,
                typeStats
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
