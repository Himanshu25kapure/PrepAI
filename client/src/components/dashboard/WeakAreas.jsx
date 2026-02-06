import { AlertCircle, CheckCircle } from 'lucide-react';
import './WeakAreas.css';

const WeakAreas = ({ areas }) => {
    if (!areas || areas.length === 0) {
        return (
            <div className="weak-empty">
                <CheckCircle size={32} className="text-success" />
                <p>Great job! No weak areas detected.</p>
                <span>Keep up the consistent preparation!</span>
            </div>
        );
    }

    return (
        <div className="weak-list">
            {areas.map((area, index) => (
                <div key={index} className="weak-item">
                    <div className="weak-icon">
                        <AlertCircle size={18} />
                    </div>
                    <div className="weak-content">
                        <h4 className="weak-area">{area.area}</h4>
                        <p className="weak-suggestion">{area.suggestion}</p>
                    </div>
                    {area.completion !== undefined && (
                        <div className="weak-score">
                            <span className="weak-score-value">{area.completion}%</span>
                            <span className="weak-score-label">Complete</span>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default WeakAreas;
