import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './StatsCard.css';

const StatsCard = ({ icon: Icon, label, value, total, color = 'primary', link }) => {
    const colorClasses = {
        primary: 'stats-card-primary',
        success: 'stats-card-success',
        warning: 'stats-card-warning',
        info: 'stats-card-info',
        error: 'stats-card-error'
    };

    return (
        <div className={`stats-card ${colorClasses[color]}`}>
            <div className="stats-card-icon">
                <Icon size={24} />
            </div>
            <div className="stats-card-content">
                <p className="stats-card-label">{label}</p>
                <p className="stats-card-value">
                    {value}
                    {total && <span className="stats-card-total">/{total}</span>}
                </p>
            </div>
            {link && (
                <Link to={link} className="stats-card-link">
                    <ChevronRight size={20} />
                </Link>
            )}
        </div>
    );
};

export default StatsCard;
