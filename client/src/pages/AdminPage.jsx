import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Users, BookOpen, Building2, Activity, Plus, Edit2, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import './AdminPage.css';

const AdminPage = () => {
    const { isAdmin } = useAuth();
    const [stats, setStats] = useState(null);
    const [companies, setCompanies] = useState([]);
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('company');
    const [editingItem, setEditingItem] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, companiesRes, topicsRes] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/companies'),
                api.get('/topics')
            ]);
            setStats(statsRes.data.stats);
            setCompanies(companiesRes.data.companies);
            setTopics(topicsRes.data.topics);
        } catch (error) {
            toast.error('Failed to load admin data');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCompany = async (id) => {
        if (!confirm('Delete this company?')) return;
        try {
            await api.delete(`/companies/${id}`);
            setCompanies(prev => prev.filter(c => c._id !== id));
            toast.success('Company deleted');
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    const handleDeleteTopic = async (id) => {
        if (!confirm('Delete this topic?')) return;
        try {
            await api.delete(`/topics/${id}`);
            setTopics(prev => prev.filter(t => t._id !== id));
            toast.success('Topic deleted');
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    if (!isAdmin) {
        return (
            <div className="admin-unauthorized">
                <h2>Access Denied</h2>
                <p>You need admin privileges to access this page.</p>
            </div>
        );
    }

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="admin-page animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Admin Panel</h1>
                    <p className="page-subtitle">Manage platform content and view statistics</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                >
                    Overview
                </button>
                <button
                    className={`tab ${activeTab === 'companies' ? 'active' : ''}`}
                    onClick={() => setActiveTab('companies')}
                >
                    Companies
                </button>
                <button
                    className={`tab ${activeTab === 'topics' ? 'active' : ''}`}
                    onClick={() => setActiveTab('topics')}
                >
                    Topics
                </button>
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && stats && (
                <div className="admin-overview">
                    <div className="admin-stats-grid">
                        <div className="admin-stat card">
                            <div className="admin-stat-icon">
                                <Users size={24} />
                            </div>
                            <div className="admin-stat-content">
                                <span className="admin-stat-value">{stats.users?.total || 0}</span>
                                <span className="admin-stat-label">Total Users</span>
                            </div>
                        </div>
                        <div className="admin-stat card">
                            <div className="admin-stat-icon success">
                                <Activity size={24} />
                            </div>
                            <div className="admin-stat-content">
                                <span className="admin-stat-value">{stats.users?.activeThisWeek || 0}</span>
                                <span className="admin-stat-label">Active This Week</span>
                            </div>
                        </div>
                        <div className="admin-stat card">
                            <div className="admin-stat-icon warning">
                                <Building2 size={24} />
                            </div>
                            <div className="admin-stat-content">
                                <span className="admin-stat-value">{stats.content?.companies || 0}</span>
                                <span className="admin-stat-label">Companies</span>
                            </div>
                        </div>
                        <div className="admin-stat card">
                            <div className="admin-stat-icon info">
                                <BookOpen size={24} />
                            </div>
                            <div className="admin-stat-content">
                                <span className="admin-stat-value">{stats.content?.topics || 0}</span>
                                <span className="admin-stat-label">Topics</span>
                            </div>
                        </div>
                    </div>

                    <div className="admin-details card">
                        <h3>Topic Distribution</h3>
                        <div className="distribution-list">
                            {Object.entries(stats.content?.topicsByCategory || {}).map(([cat, count]) => (
                                <div key={cat} className="distribution-item">
                                    <span className="distribution-label">{cat}</span>
                                    <span className="distribution-value">{count} topics</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Companies Tab */}
            {activeTab === 'companies' && (
                <div className="admin-companies">
                    <div className="admin-section-header">
                        <h2>Manage Companies</h2>
                    </div>
                    <div className="admin-table-wrap card">
                        <table className="table admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Type</th>
                                    <th>Difficulty</th>
                                    <th>DSA %</th>
                                    <th>Rounds</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {companies.map(company => (
                                    <tr key={company._id}>
                                        <td>{company.name}</td>
                                        <td>
                                            <span className={`badge badge-${company.type === 'product' ? 'primary' : 'info'}`}>
                                                {company.type}
                                            </span>
                                        </td>
                                        <td>{company.difficulty}</td>
                                        <td>{company.dsaWeightage}%</td>
                                        <td>{company.rounds?.length || 0}</td>
                                        <td>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => handleDeleteCompany(company._id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Topics Tab */}
            {activeTab === 'topics' && (
                <div className="admin-topics">
                    <div className="admin-section-header">
                        <h2>Manage Topics</h2>
                    </div>
                    <div className="admin-table-wrap card">
                        <table className="table admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Difficulty</th>
                                    <th>Est. Hours</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topics.map(topic => (
                                    <tr key={topic._id}>
                                        <td>{topic.name}</td>
                                        <td>
                                            <span className="badge badge-primary">{topic.category}</span>
                                        </td>
                                        <td>
                                            <span className={`badge badge-${topic.difficulty === 'easy' ? 'success' :
                                                    topic.difficulty === 'medium' ? 'warning' : 'error'
                                                }`}>
                                                {topic.difficulty}
                                            </span>
                                        </td>
                                        <td>{topic.estimatedHours}h</td>
                                        <td>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => handleDeleteTopic(topic._id)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPage;
