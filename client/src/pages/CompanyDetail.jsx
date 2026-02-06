import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Building2, CheckCircle, Clock, Target } from 'lucide-react';
import './CompanyDetail.css';

const CompanyDetail = () => {
    const { id } = useParams();
    const [company, setCompany] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCompany();
    }, [id]);

    const fetchCompany = async () => {
        try {
            const response = await api.get(`/companies/${id}`);
            setCompany(response.data.company);
        } catch (error) {
            console.error('Failed to load company');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    if (!company) {
        return (
            <div className="empty-state">
                <h2>Company not found</h2>
                <Link to="/companies" className="btn btn-primary">Back to Companies</Link>
            </div>
        );
    }

    return (
        <div className="company-detail animate-fade-in">
            <Link to="/companies" className="back-link">
                <ArrowLeft size={18} />
                <span>Back to Companies</span>
            </Link>

            <div className="company-hero card">
                <div className="company-hero-content">
                    <div className="company-logo-large">
                        <Building2 size={40} />
                    </div>
                    <div>
                        <span className={`badge badge-${company.type === 'product' ? 'primary' : 'info'}`}>
                            {company.type} based
                        </span>
                        <h1 className="company-title">{company.name}</h1>
                        <p className="company-desc">{company.description}</p>
                    </div>
                </div>

                <div className="company-quick-stats">
                    <div className="quick-stat">
                        <span className="quick-stat-value">{company.dsaWeightage}%</span>
                        <span className="quick-stat-label">DSA Weightage</span>
                    </div>
                    <div className="quick-stat">
                        <span className="quick-stat-value">{company.rounds?.length || 0}</span>
                        <span className="quick-stat-label">Interview Rounds</span>
                    </div>
                    <div className="quick-stat">
                        <span className="quick-stat-value">{company.avgPackage}</span>
                        <span className="quick-stat-label">Avg Package</span>
                    </div>
                </div>
            </div>

            <div className="company-sections">
                {/* Required Skills */}
                <div className="company-section card">
                    <h2 className="section-title">
                        <Target size={20} />
                        Required Skills
                    </h2>
                    <div className="skills-list">
                        {company.requiredSkills?.map((skill, i) => (
                            <span key={i} className="skill-tag">{skill}</span>
                        ))}
                    </div>
                </div>

                {/* Interview Rounds */}
                <div className="company-section card">
                    <h2 className="section-title">
                        <CheckCircle size={20} />
                        Interview Process
                    </h2>
                    <div className="rounds-timeline">
                        {company.rounds?.map((round, i) => (
                            <div key={i} className="round-item">
                                <div className="round-number">{i + 1}</div>
                                <div className="round-content">
                                    <h4 className="round-name">{round.name}</h4>
                                    <span className={`badge badge-${round.type === 'hr' ? 'info' : 'warning'}`}>
                                        {round.type}
                                    </span>
                                    <p className="round-desc">{round.description}</p>
                                    {round.duration && (
                                        <span className="round-duration">
                                            <Clock size={14} />
                                            {round.duration} mins
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDetail;
