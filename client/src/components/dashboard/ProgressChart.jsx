import './ProgressChart.css';

const ProgressChart = ({ data }) => {
    if (!data) {
        return <p className="text-muted text-center">Loading...</p>;
    }

    const categories = [
        { key: 'dsa', label: 'DSA', color: 'primary' },
        { key: 'core', label: 'Core CS', color: 'success' },
        { key: 'behavioral', label: 'Behavioral', color: 'warning' }
    ];

    return (
        <div className="progress-chart">
            {categories.map(cat => {
                const catData = data[cat.key] || { percentage: 0, completed: 0, total: 0 };
                return (
                    <div key={cat.key} className="progress-chart-item">
                        <div className="progress-chart-header">
                            <span className="progress-chart-label">{cat.label}</span>
                            <span className="progress-chart-value">{catData.completed}/{catData.total}</span>
                        </div>
                        <div className="progress">
                            <div
                                className={`progress-bar progress-bar-${cat.color}`}
                                style={{ width: `${catData.percentage}%` }}
                            />
                        </div>
                        <span className="progress-chart-percent">{catData.percentage}%</span>
                    </div>
                );
            })}
        </div>
    );
};

export default ProgressChart;
