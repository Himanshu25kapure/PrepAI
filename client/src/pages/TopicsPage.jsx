import { useState, useEffect } from 'react';
import api from '../services/api';
import { BookOpen, Clock, CheckCircle, Circle, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import './TopicsPage.css';

const TopicsPage = () => {
    const [topics, setTopics] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    useEffect(() => {
        fetchTopics();
    }, []);

    const fetchTopics = async () => {
        try {
            const response = await api.get('/topics/progress');
            setTopics(response.data.topics);
            setStats(response.data.stats);
        } catch (error) {
            toast.error('Failed to load topics');
        } finally {
            setLoading(false);
        }
    };

    const updateProgress = async (topicId, status) => {
        try {
            await api.put(`/topics/${topicId}/progress`, { status });

            // Update local state
            setTopics(prev => prev.map(t =>
                t._id === topicId
                    ? { ...t, progress: { ...t.progress, status } }
                    : t
            ));

            toast.success('Progress updated!');
        } catch (error) {
            toast.error('Failed to update progress');
        }
    };

    const filteredTopics = topics.filter(topic => {
        const statusMatch = filter === 'all' || topic.progress?.status === filter ||
            (filter === 'not-started' && !topic.progress?.status);
        const categoryMatch = categoryFilter === 'all' || topic.category === categoryFilter;
        return statusMatch && categoryMatch;
    });

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="status-icon completed" size={18} />;
            case 'in-progress':
                return <Loader className="status-icon in-progress" size={18} />;
            default:
                return <Circle className="status-icon not-started" size={18} />;
        }
    };

    const getDifficultyBadge = (difficulty) => {
        const colors = {
            easy: 'success',
            medium: 'warning',
            hard: 'error'
        };
        return <span className={`badge badge-${colors[difficulty]}`}>{difficulty}</span>;
    };

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="topics-page animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">DSA Topics</h1>
                    <p className="page-subtitle">Track your preparation progress</p>
                </div>

                {stats && (
                    <div className="topics-summary">
                        <div className="summary-item">
                            <span className="summary-value">{stats.completed}</span>
                            <span className="summary-label">Completed</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-value">{stats.inProgress}</span>
                            <span className="summary-label">In Progress</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-value">{stats.total}</span>
                            <span className="summary-label">Total</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Filters */}
            <div className="topics-filters">
                <div className="filter-group">
                    <label>Status:</label>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="form-select form-input"
                    >
                        <option value="all">All</option>
                        <option value="not-started">Not Started</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Category:</label>
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="form-select form-input"
                    >
                        <option value="all">All Categories</option>
                        <option value="dsa">DSA</option>
                        <option value="core">Core CS</option>
                        <option value="behavioral">Behavioral</option>
                    </select>
                </div>
            </div>

            {/* Topics List */}
            <div className="topics-grid">
                {filteredTopics.map(topic => (
                    <div key={topic._id} className="topic-card card">
                        <div className="topic-header">
                            <div className="topic-status">
                                {getStatusIcon(topic.progress?.status)}
                            </div>
                            <div className="topic-badges">
                                {getDifficultyBadge(topic.difficulty)}
                                <span className="badge badge-primary">{topic.category}</span>
                            </div>
                        </div>

                        <h3 className="topic-name">{topic.name}</h3>
                        <p className="topic-description">{topic.description}</p>

                        <div className="topic-meta">
                            <span className="topic-time">
                                <Clock size={14} />
                                {topic.estimatedHours}h estimated
                            </span>
                        </div>

                        <div className="topic-actions">
                            <select
                                value={topic.progress?.status || 'not-started'}
                                onChange={(e) => updateProgress(topic._id, e.target.value)}
                                className="form-select form-input topic-status-select"
                            >
                                <option value="not-started">Not Started</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>

            {filteredTopics.length === 0 && (
                <div className="empty-state">
                    <BookOpen className="empty-state-icon" />
                    <h3 className="empty-state-title">No topics found</h3>
                    <p className="empty-state-text">Try adjusting your filters</p>
                </div>
            )}
        </div>
    );
};

export default TopicsPage;
