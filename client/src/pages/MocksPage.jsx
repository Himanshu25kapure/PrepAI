import { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar, Plus, Clock, Star, X, Edit2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import './MocksPage.css';

const MocksPage = () => {
    const [mocks, setMocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingMock, setEditingMock] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        scheduledAt: '',
        type: 'dsa',
        duration: 60,
        notes: ''
    });

    useEffect(() => {
        fetchMocks();
    }, []);

    const fetchMocks = async () => {
        try {
            const response = await api.get('/mocks');
            setMocks(response.data.mocks);
        } catch (error) {
            toast.error('Failed to load mock interviews');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingMock) {
                await api.put(`/mocks/${editingMock._id}`, formData);
                toast.success('Mock interview updated!');
            } else {
                await api.post('/mocks', formData);
                toast.success('Mock interview scheduled!');
            }
            fetchMocks();
            closeModal();
        } catch (error) {
            toast.error('Failed to save mock interview');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this mock interview?')) return;
        try {
            await api.delete(`/mocks/${id}`);
            setMocks(prev => prev.filter(m => m._id !== id));
            toast.success('Mock interview deleted');
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    const handleComplete = async (mock) => {
        const rating = prompt('Rate this interview (1-5):');
        if (!rating) return;

        const feedback = prompt('Any feedback? (optional)');

        try {
            await api.put(`/mocks/${mock._id}`, {
                status: 'completed',
                rating: parseInt(rating),
                feedback: feedback || ''
            });
            toast.success('Interview marked as complete!');
            fetchMocks();
        } catch (error) {
            toast.error('Failed to update');
        }
    };

    const openModal = (mock = null) => {
        if (mock) {
            setEditingMock(mock);
            setFormData({
                title: mock.title,
                scheduledAt: new Date(mock.scheduledAt).toISOString().slice(0, 16),
                type: mock.type,
                duration: mock.duration,
                notes: mock.notes || ''
            });
        } else {
            setEditingMock(null);
            setFormData({
                title: '',
                scheduledAt: '',
                type: 'dsa',
                duration: 60,
                notes: ''
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingMock(null);
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status) => {
        const colors = {
            scheduled: 'primary',
            completed: 'success',
            cancelled: 'error',
            missed: 'warning'
        };
        return <span className={`badge badge-${colors[status]}`}>{status}</span>;
    };

    const getTypeBadge = (type) => {
        const colors = {
            hr: 'info',
            technical: 'primary',
            dsa: 'warning',
            'system-design': 'error',
            behavioral: 'success'
        };
        return <span className={`badge badge-${colors[type]}`}>{type}</span>;
    };

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="mocks-page animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Mock Interviews</h1>
                    <p className="page-subtitle">Schedule and track your practice interviews</p>
                </div>
                <button className="btn btn-primary" onClick={() => openModal()}>
                    <Plus size={18} />
                    Schedule Interview
                </button>
            </div>

            {/* Mocks List */}
            <div className="mocks-list">
                {mocks.length === 0 ? (
                    <div className="empty-state card">
                        <Calendar className="empty-state-icon" />
                        <h3 className="empty-state-title">No mock interviews yet</h3>
                        <p className="empty-state-text">Schedule your first mock interview to get started</p>
                        <button className="btn btn-primary" onClick={() => openModal()}>
                            Schedule Now
                        </button>
                    </div>
                ) : (
                    mocks.map(mock => (
                        <div key={mock._id} className="mock-card card">
                            <div className="mock-header">
                                <div className="mock-badges">
                                    {getStatusBadge(mock.status)}
                                    {getTypeBadge(mock.type)}
                                </div>
                                <div className="mock-actions">
                                    {mock.status === 'scheduled' && (
                                        <>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => handleComplete(mock)}
                                            >
                                                <Star size={16} />
                                                Complete
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-sm"
                                                onClick={() => openModal(mock)}
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                        </>
                                    )}
                                    <button
                                        className="btn btn-ghost btn-sm"
                                        onClick={() => handleDelete(mock._id)}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="mock-title">{mock.title}</h3>

                            <div className="mock-meta">
                                <span className="mock-date">
                                    <Calendar size={14} />
                                    {formatDate(mock.scheduledAt)}
                                </span>
                                <span className="mock-duration">
                                    <Clock size={14} />
                                    {mock.duration} mins
                                </span>
                            </div>

                            {mock.status === 'completed' && mock.rating && (
                                <div className="mock-rating">
                                    <span>Rating:</span>
                                    <div className="rating-stars">
                                        {Array(5).fill(0).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={16}
                                                className={i < mock.rating ? 'filled' : ''}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {mock.feedback && (
                                <p className="mock-feedback">{mock.feedback}</p>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2 className="modal-title">
                                {editingMock ? 'Edit Interview' : 'Schedule Interview'}
                            </h2>
                            <button className="modal-close" onClick={closeModal}>
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="e.g., DSA Practice Round"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Date & Time</label>
                                <input
                                    type="datetime-local"
                                    className="form-input"
                                    value={formData.scheduledAt}
                                    onChange={e => setFormData({ ...formData, scheduledAt: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label className="form-label">Type</label>
                                    <select
                                        className="form-input form-select"
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option value="dsa">DSA</option>
                                        <option value="technical">Technical</option>
                                        <option value="hr">HR</option>
                                        <option value="behavioral">Behavioral</option>
                                        <option value="system-design">System Design</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Duration (mins)</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        value={formData.duration}
                                        onChange={e => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                                        min="15"
                                        max="180"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Notes (optional)</label>
                                <textarea
                                    className="form-input form-textarea"
                                    value={formData.notes}
                                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                    placeholder="Any preparation notes..."
                                />
                            </div>

                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingMock ? 'Update' : 'Schedule'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MocksPage;
