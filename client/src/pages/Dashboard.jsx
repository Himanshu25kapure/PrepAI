import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
    BookOpen,
    Flame,
    Calendar,
    TrendingUp,
    Target,
    Award,
    AlertTriangle,
    ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import IRSWidget from '../components/dashboard/IRSWidget';
import StatsCard from '../components/dashboard/StatsCard';
import ProgressChart from '../components/dashboard/ProgressChart';
import UpcomingMocks from '../components/dashboard/UpcomingMocks';
import WeakAreas from '../components/dashboard/WeakAreas';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        topicsCompleted: 0,
        totalTopics: 0,
        currentStreak: 0,
        upcomingMocks: 0
    });
    const [irsData, setIrsData] = useState(null);
    const [topicStats, setTopicStats] = useState(null);
    const [weakAreas, setWeakAreas] = useState([]);
    const [upcomingMocks, setUpcomingMocks] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Fetch all dashboard data in parallel
            const [irsRes, topicsRes, streakRes, mocksRes, weakRes] = await Promise.all([
                api.get('/irs'),
                api.get('/topics/stats'),
                api.get('/streaks'),
                api.get('/mocks/upcoming'),
                api.get('/irs/weak-areas')
            ]);

            setIrsData(irsRes.data.irs);
            setTopicStats(topicsRes.data.stats);
            setWeakAreas(weakRes.data.weakAreas || []);
            setUpcomingMocks(mocksRes.data.mocks || []);

            // Calculate stats
            const irs = irsRes.data.irs;
            setStats({
                topicsCompleted: irs.details.topicsCompleted,
                totalTopics: irs.details.totalTopics,
                currentStreak: streakRes.data.currentStreak,
                upcomingMocks: mocksRes.data.mocks?.length || 0
            });

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="dashboard animate-fade-in">
            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">
                        {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="dashboard-subtitle">
                        Here's your preparation overview
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="dashboard-stats">
                <StatsCard
                    icon={BookOpen}
                    label="Topics Completed"
                    value={stats.topicsCompleted}
                    total={stats.totalTopics}
                    color="primary"
                    link="/topics"
                />
                <StatsCard
                    icon={Flame}
                    label="Current Streak"
                    value={`${stats.currentStreak} days`}
                    color="warning"
                    link="/streak"
                />
                <StatsCard
                    icon={Calendar}
                    label="Upcoming Mocks"
                    value={stats.upcomingMocks}
                    color="info"
                    link="/mocks"
                />
                <StatsCard
                    icon={TrendingUp}
                    label="DSA Progress"
                    value={`${topicStats?.dsa?.percentage || 0}%`}
                    color="success"
                    link="/topics"
                />
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* IRS Widget - Main Feature */}
                <div className="dashboard-irs">
                    <IRSWidget data={irsData} />
                </div>

                {/* Progress Chart */}
                <div className="dashboard-progress">
                    <div className="card">
                        <div className="card-header">
                            <h2 className="card-title">Topic Progress</h2>
                            <Link to="/topics" className="btn btn-ghost btn-sm">
                                View All <ChevronRight size={16} />
                            </Link>
                        </div>
                        <ProgressChart data={topicStats} />
                    </div>
                </div>

                {/* Upcoming Mocks */}
                <div className="dashboard-mocks">
                    <div className="card">
                        <div className="card-header">
                            <h2 className="card-title">Upcoming Interviews</h2>
                            <Link to="/mocks" className="btn btn-ghost btn-sm">
                                View All <ChevronRight size={16} />
                            </Link>
                        </div>
                        <UpcomingMocks mocks={upcomingMocks} />
                    </div>
                </div>

                {/* Weak Areas */}
                <div className="dashboard-weak">
                    <div className="card">
                        <div className="card-header">
                            <h2 className="card-title">
                                <AlertTriangle size={18} className="text-warning" />
                                Areas to Improve
                            </h2>
                        </div>
                        <WeakAreas areas={weakAreas} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
