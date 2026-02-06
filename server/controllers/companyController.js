import Company from '../models/Company.js';

// @desc    Get all companies
// @route   GET /api/companies
// @access  Public
export const getCompanies = async (req, res) => {
    try {
        const { type, difficulty } = req.query;
        let query = {};

        if (type) query.type = type;
        if (difficulty) query.difficulty = difficulty;

        const companies = await Company.find(query).sort({ name: 1 });
        res.json({ success: true, count: companies.length, companies });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single company
// @route   GET /api/companies/:id
// @access  Public
export const getCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        res.json({ success: true, company });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create company
// @route   POST /api/companies
// @access  Private/Admin
export const createCompany = async (req, res) => {
    try {
        const company = await Company.create(req.body);
        res.status(201).json({ success: true, company });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update company
// @route   PUT /api/companies/:id
// @access  Private/Admin
export const updateCompany = async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        res.json({ success: true, company });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete company
// @route   DELETE /api/companies/:id
// @access  Private/Admin
export const deleteCompany = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }

        await company.deleteOne();
        res.json({ success: true, message: 'Company deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
