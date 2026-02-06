import { useState, useEffect } from 'react';
import api from '../services/api';
import { Flame, Calendar, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import './StreakPage.css';

const StreakPage = () => {
    const [streakData, setStreakData] = useState(null);
    const [calendarData, setCalendarData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    useEffect(() => {
        fetchStreakData();
    }, []);

    useEffect(() => {
        fetchCalendarData();
    }, [currentMonth, currentYear]);

    const fetchStreakData = async () => {
        try {
            const response = await api.get('/streaks');
            setStreakData(response.data);
        } catch (error) {
            console.error('Failed to load streak data');
        } finally {
            setLoading(false);
        }
    };

    const fetchCalendarData = async () => {
        try {
            const response = await api.get(`/streaks/calendar?month=${currentMonth}&year=${currentYear}`);
            setCalendarData(response.data.calendar);
        } catch (error) {
            console.error('Failed to load calendar');
        }
    };

    const markToday = async () => {
        try {
            const response = await api.post('/streaks/mark', {
                activities: ['dsa']
            });
            setStreakData(prev => ({
                ...prev,
                currentStreak: response.data.currentStreak,
                todayCompleted: true
            }));
            toast.success('🔥 Day marked! Keep the streak going!');
            fetchCalendarData();
        } catch (error) {
            toast.error('Failed to mark today');
        }
    };

    const getMonthName = (month) => {
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];
        return months[month];
    };

    const getDayName = (day) => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        return days[day];
    };

    const getFirstDayOfMonth = () => {
        return new Date(currentYear, currentMonth, 1).getDay();
    };

    const motivationalMessages = [
        "🔥 You're on fire! Keep it up!",
        "💪 Consistency is key to success!",
        "🎯 Each day gets you closer to your goal!",
        "⭐ Your dedication is inspiring!",
        "🚀 Great progress! Don't stop now!"
    ];

    const getMessage = () => {
        if (!streakData?.currentStreak) return "Start your streak today!";
        return motivationalMessages[streakData.currentStreak % motivationalMessages.length];
    };

    if (loading) {
        return <div className="page-loading"><div className="spinner"></div></div>;
    }

    return (
        <div className="streak-page animate-fade-in">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Preparation Streak</h1>
                    <p className="page-subtitle">Track your daily preparation consistency</p>
                </div>
            </div>

            {/* Streak Stats */}
            <div className="streak-stats">
                <div className="streak-main card">
                    <div className="streak-flame">
                        <Flame size={48} className={streakData?.todayCompleted ? 'active' : ''} />
                    </div>
                    <div className="streak-count">{streakData?.currentStreak || 0}</div>
                    <div className="streak-label">Day Streak</div>
                    <p className="streak-message">{getMessage()}</p>

                    {!streakData?.todayCompleted && (
                        <button className="btn btn-primary btn-lg" onClick={markToday}>
                            <CheckCircle size={20} />
                            Mark Today Complete
                        </button>
                    )}

                    {streakData?.todayCompleted && (
                        <div className="streak-done">
                            <CheckCircle size={20} />
                            Today's preparation complete!
                        </div>
                    )}
                </div>

                <div className="streak-info card">
                    <h3>Streak Statistics</h3>
                    <div className="streak-info-grid">
                        <div className="streak-info-item">
                            <span className="streak-info-value">{streakData?.currentStreak || 0}</span>
                            <span className="streak-info-label">Current Streak</span>
                        </div>
                        <div className="streak-info-item">
                            <span className="streak-info-value">{streakData?.longestStreak || 0}</span>
                            <span className="streak-info-label">Longest Streak</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Calendar View */}
            <div className="streak-calendar card">
                <div className="calendar-header">
                    <button
                        className="btn btn-ghost"
                        onClick={() => {
                            if (currentMonth === 0) {
                                setCurrentMonth(11);
                                setCurrentYear(currentYear - 1);
                            } else {
                                setCurrentMonth(currentMonth - 1);
                            }
                        }}
                    >
                        ←
                    </button>
                    <h3 className="calendar-title">
                        {getMonthName(currentMonth)} {currentYear}
                    </h3>
                    <button
                        className="btn btn-ghost"
                        onClick={() => {
                            if (currentMonth === 11) {
                                setCurrentMonth(0);
                                setCurrentYear(currentYear + 1);
                            } else {
                                setCurrentMonth(currentMonth + 1);
                            }
                        }}
                    >
                        →
                    </button>
                </div>

                <div className="calendar-weekdays">
                    {[0, 1, 2, 3, 4, 5, 6].map(day => (
                        <div key={day} className="weekday">{getDayName(day)}</div>
                    ))}
                </div>

                <div className="calendar-days">
                    {/* Empty cells for days before first of month */}
                    {Array(getFirstDayOfMonth()).fill(0).map((_, i) => (
                        <div key={`empty-${i}`} className="calendar-day empty"></div>
                    ))}

                    {calendarData.map((day, i) => (
                        <div
                            key={i}
                            className={`calendar-day ${day.completed ? 'completed' : ''}`}
                        >
                            <span className="day-number">{day.day}</span>
                            {day.completed && <Flame size={14} className="day-flame" />}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StreakPage;
