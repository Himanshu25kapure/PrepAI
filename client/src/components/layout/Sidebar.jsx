import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard,
    BookOpen,
    Building2,
    Flame,
    Calendar,
    Settings,
    Zap
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const { user, isAdmin } = useAuth();
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/topics', icon: BookOpen, label: 'Topics' },
        { path: '/companies', icon: Building2, label: 'Companies' },
        { path: '/streak', icon: Flame, label: 'Streak' },
        { path: '/mocks', icon: Calendar, label: 'Mock Interviews' },
    ];

    if (isAdmin) {
        navItems.push({ path: '/admin', icon: Settings, label: 'Admin Panel' });
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <Zap className="sidebar-logo-icon" />
                    <span className="sidebar-logo-text">PrepAI</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                <ul className="sidebar-menu">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <item.icon className="sidebar-link-icon" />
                                <span>{item.label}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="sidebar-user-avatar">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div className="sidebar-user-info">
                        <p className="sidebar-user-name">{user?.name || 'User'}</p>
                        <p className="sidebar-user-role">{user?.role || 'Student'}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
