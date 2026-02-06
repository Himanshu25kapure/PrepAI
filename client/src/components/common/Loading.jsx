import './Loading.css';

const Loading = ({ fullScreen = false, text = 'Loading...' }) => {
    if (fullScreen) {
        return (
            <div className="loading-fullscreen">
                <div className="loading-content">
                    <div className="loading-spinner"></div>
                    <p className="loading-text">{text}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="loading-inline">
            <div className="loading-spinner"></div>
            {text && <span className="loading-text">{text}</span>}
        </div>
    );
};

export default Loading;
