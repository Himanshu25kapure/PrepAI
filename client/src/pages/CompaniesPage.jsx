import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Building2, ChevronRight, Star, Users } from 'lucide-react';
import './CompaniesPage.css';

const CompaniesPage = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchCompanies();
    }, []);

    const fetchCompanies = async () => {
        try {
            const response = await api.get('/companies');
            setCompanies(response.data.companies);
        } catch (error) {
            console.error('Failed to load companies');
        } finally {
            setLoading(false);
        }
    };

    const filteredCompanies = filter === 'all'
        ? companies
        : companies.filter(c => c.type === filter);

    const getDifficultyStars = (difficulty) => {
        const stars = { easy: 1, medium: 2, hard: 3 };
        return Array(stars[difficulty] || 1).fill(0);
    };

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="companies-page animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Target Companies</h1>
                    <p className="page-subtitle">Choose your target company and prepare accordingly</p>
                </div>
            </div>

            {/* Filters */}
            <div className="companies-filters">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => setFilter('all')}
                >
                    All Companies
                </button>
                <button
                    className={`filter-btn ${filter === 'product' ? 'active' : ''}`}
                    onClick={() => setFilter('product')}
                >
                    Product Based
                </button>
                <button
                    className={`filter-btn ${filter === 'service' ? 'active' : ''}`}
                    onClick={() => setFilter('service')}
                >
                    Service Based
                </button>
            </div>

            {/* Companies Grid */}
            <div className="companies-grid">
                {filteredCompanies.map(company => (
                    <Link
                        key={company._id}
                        to={`/companies/${company._id}`}
                        className="company-card card"
                    >
                        <div className="company-header">
                            <div className="company-icon">
                                <Building2 size={24} />
                            </div>
                            <span className={`badge badge-${company.type === 'product' ? 'primary' : 'info'}`}>
                                {company.type}
                            </span>
                        </div>

                        <h3 className="company-name">{company.name}</h3>
                        <p className="company-description">{company.description}</p>

                        <div className="company-meta">
                            <div className="company-difficulty">
                                <span>Difficulty:</span>
                                <div className="difficulty-stars">
                                    {getDifficultyStars(company.difficulty).map((_, i) => (
                                        <Star key={i} size={14} className="star filled" />
                                    ))}
                                </div>
                            </div>

                            {company.avgPackage && (
                                <div className="company-package">
                                    <span>Package:</span>
                                    <strong>{company.avgPackage}</strong>
                                </div>
                            )}
                        </div>

                        <div className="company-stats">
                            <div className="company-stat">
                                <span className="company-stat-value">{company.rounds?.length || 0}</span>
                                <span className="company-stat-label">Rounds</span>
                            </div>
                            <div className="company-stat">
                                <span className="company-stat-value">{company.dsaWeightage}%</span>
                                <span className="company-stat-label">DSA Focus</span>
                            </div>
                        </div>

                        <div className="company-footer">
                            <span>View Roadmap</span>
                            <ChevronRight size={18} />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CompaniesPage;
