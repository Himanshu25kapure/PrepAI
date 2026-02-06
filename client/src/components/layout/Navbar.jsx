import { useAuth } from '../../context/AuthContext';
import { LogOut, Bell, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        await logout();
    };

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <div className="navbar-search">
                    <Search className="navbar-search-icon" />
                    <input
                        type="text"
                        placeholder="Search topics, companies..."
                        className="navbar-search-input"
                    />
                </div>
            </div>

            <div className="navbar-right">
                <button className="navbar-icon-btn">
                    <Bell size={20} />
                </button>

                <div className="navbar-divider"></div>

                <div className="navbar-user">
                    <span className="navbar-user-name">{user?.name}</span>
                    <button
                        className="btn btn-ghost navbar-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
