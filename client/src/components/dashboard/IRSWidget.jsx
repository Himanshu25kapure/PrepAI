import { Award, TrendingUp, Brain, Users, Flame } from 'lucide-react';
import './IRSWidget.css';

const IRSWidget = ({ data }) => {
    if (!data) {
        return (
            <div className="irs-widget card">
                <p className="text-muted">Loading IRS data...</p>
            </div>
        );
    }

    const { overallScore, breakdown, details } = data;

    const getScoreColor = (score) => {
        if (score >= 80) return 'excellent';
        if (score >= 60) return 'good';
        if (score >= 40) return 'fair';
        return 'needs-work';
    };

    const getScoreMessage = (score) => {
        if (score >= 80) return "You're interview ready! 🚀";
        if (score >= 60) return 'Great progress! Keep going! 💪';
        if (score >= 40) return 'Good start! More practice needed';
        return 'Time to start preparing! 📚';
    };

    const scoreClass = getScoreColor(overallScore);

    return (
        <div className="irs-widget card">
            <div className="irs-header">
                <div className="irs-title">
                    <Award className="irs-title-icon" />
                    <span>Interview Readiness Score</span>
                </div>
                <span className="badge badge-primary">Unique Feature</span>
            </div>

            {/* Main Score Circle */}
            <div className="irs-score-container">
                <div className={`irs-score-circle ${scoreClass}`}>
                    <svg className="irs-score-svg" viewBox="0 0 100 100">
                        <circle
                            className="irs-score-bg"
                            cx="50"
                            cy="50"
                            r="45"
                        />
                        <circle
                            className="irs-score-progress"
                            cx="50"
                            cy="50"
                            r="45"
                            strokeDasharray={`${overallScore * 2.83} 283`}
                        />
                    </svg>
                    <div className="irs-score-value">
                        <span className="irs-score-number">{overallScore}</span>
                        <span className="irs-score-label">/ 100</span>
                    </div>
                </div>
                <p className="irs-message">{getScoreMessage(overallScore)}</p>
            </div>

            {/* Breakdown */}
            <div className="irs-breakdown">
                <h3 className="irs-breakdown-title">Score Breakdown</h3>

                <div className="irs-breakdown-item">
                    <div className="irs-breakdown-label">
                        <Brain size={16} />
                        <span>DSA Readiness</span>
                    </div>
                    <div className="irs-breakdown-bar">
                        <div
                            className="irs-breakdown-fill primary"
                            style={{ width: `${breakdown.dsaScore}%` }}
                        />
                    </div>
                    <span className="irs-breakdown-value">{breakdown.dsaScore}%</span>
                </div>

                <div className="irs-breakdown-item">
                    <div className="irs-breakdown-label">
                        <TrendingUp size={16} />
                        <span>Mock Performance</span>
                    </div>
                    <div className="irs-breakdown-bar">
                        <div
                            className="irs-breakdown-fill success"
                            style={{ width: `${breakdown.mockScore}%` }}
                        />
                    </div>
                    <span className="irs-breakdown-value">{breakdown.mockScore}%</span>
                </div>

                <div className="irs-breakdown-item">
                    <div className="irs-breakdown-label">
                        <Flame size={16} />
                        <span>Consistency</span>
                    </div>
                    <div className="irs-breakdown-bar">
                        <div
                            className="irs-breakdown-fill warning"
                            style={{ width: `${breakdown.streakScore}%` }}
                        />
                    </div>
                    <span className="irs-breakdown-value">{breakdown.streakScore}%</span>
                </div>

                <div className="irs-breakdown-item">
                    <div className="irs-breakdown-label">
                        <Users size={16} />
                        <span>Behavioral</span>
                    </div>
                    <div className="irs-breakdown-bar">
                        <div
                            className="irs-breakdown-fill info"
                            style={{ width: `${breakdown.behavioralScore}%` }}
                        />
                    </div>
                    <span className="irs-breakdown-value">{breakdown.behavioralScore}%</span>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="irs-quick-stats">
                <div className="irs-quick-stat">
                    <span className="irs-quick-value">{details.topicsCompleted}</span>
                    <span className="irs-quick-label">Topics Done</span>
                </div>
                <div className="irs-quick-stat">
                    <span className="irs-quick-value">{details.mockInterviewsCompleted}</span>
                    <span className="irs-quick-label">Mocks Done</span>
                </div>
                <div className="irs-quick-stat">
                    <span className="irs-quick-value">{details.currentStreak}</span>
                    <span className="irs-quick-label">Day Streak</span>
                </div>
            </div>
        </div>
    );
};

export default IRSWidget;
