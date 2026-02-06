import { Calendar, Clock } from 'lucide-react';
import './UpcomingMocks.css';

const UpcomingMocks = ({ mocks }) => {
    if (!mocks || mocks.length === 0) {
        return (
            <div className="upcoming-empty">
                <Calendar size={32} className="text-muted" />
                <p>No upcoming interviews</p>
                <span>Schedule one to get started!</span>
            </div>
        );
    }

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getTypeColor = (type) => {
        const colors = {
            hr: 'info',
            technical: 'primary',
            dsa: 'warning',
            'system-design': 'error',
            behavioral: 'success'
        };
        return colors[type] || 'primary';
    };

    return (
        <div className="upcoming-list">
            {mocks.slice(0, 3).map(mock => (
                <div key={mock._id} className="upcoming-item">
                    <div className="upcoming-date">
                        <Clock size={14} />
                        <span>{formatDate(mock.scheduledAt)}</span>
                    </div>
                    <h4 className="upcoming-title">{mock.title}</h4>
                    <span className={`badge badge-${getTypeColor(mock.type)}`}>
                        {mock.type}
                    </span>
                </div>
            ))}
        </div>
    );
};

export default UpcomingMocks;
